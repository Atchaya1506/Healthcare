// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * MediChain — Blockchain Medical Record Management System
 * 
 * Deploy on: Ethereum / Polygon / Hyperledger Besu
 * Three main contracts:
 *   1. PatientRegistry   — register patients, store wallet ↔ patient ID
 *   2. MedicalRecord     — upload records (IPFS hash), verify integrity
 *   3. AccessControl     — grant / revoke access per doctor/hospital
 */

// ─────────────────────────────────────────────
// 1. PATIENT REGISTRY
// ─────────────────────────────────────────────
contract PatientRegistry {
    struct Patient {
        string  patientId;       // e.g. "MC-2024-00871"
        string  name;
        string  bloodGroup;
        string  allergies;
        string  emergencyContact;
        bool    registered;
        uint256 registeredAt;
    }

    mapping(address => Patient) public patients;
    mapping(string  => address) public patientIdToAddress;

    event PatientRegistered(address indexed wallet, string patientId, uint256 timestamp);

    modifier onlyRegistered() {
        require(patients[msg.sender].registered, "Not registered");
        _;
    }

    function register(
        string memory _patientId,
        string memory _name,
        string memory _bloodGroup,
        string memory _allergies,
        string memory _emergencyContact
    ) external {
        require(!patients[msg.sender].registered, "Already registered");
        require(patientIdToAddress[_patientId] == address(0), "Patient ID taken");

        patients[msg.sender] = Patient({
            patientId:        _patientId,
            name:             _name,
            bloodGroup:       _bloodGroup,
            allergies:        _allergies,
            emergencyContact: _emergencyContact,
            registered:       true,
            registeredAt:     block.timestamp
        });
        patientIdToAddress[_patientId] = msg.sender;

        emit PatientRegistered(msg.sender, _patientId, block.timestamp);
    }

    function getPatient(address _wallet) external view returns (Patient memory) {
        return patients[_wallet];
    }

    function isRegistered(address _wallet) external view returns (bool) {
        return patients[_wallet].registered;
    }
}

// ─────────────────────────────────────────────
// 2. MEDICAL RECORD STORAGE
// ─────────────────────────────────────────────
contract MedicalRecord {
    struct Record {
        string  recordId;        // unique ID
        address patient;
        string  recordType;      // "Blood test", "ECG", "Prescription" …
        string  hospitalName;
        string  doctorName;
        string  ipfsHash;        // IPFS CID of the encrypted file
        bytes32 contentHash;     // keccak256 of file for tamper detection
        uint256 uploadedAt;
        bool    exists;
    }

    uint256 private _recordCounter;
    // patient address → list of record IDs
    mapping(address => string[]) private patientRecords;
    // recordId → Record
    mapping(string  => Record)   public  records;

    event RecordUploaded(address indexed patient, string recordId, string ipfsHash, uint256 timestamp);
    event RecordVerified(string recordId, bool tamperFree, uint256 timestamp);

    function uploadRecord(
        address _patient,
        string  memory _recordType,
        string  memory _hospitalName,
        string  memory _doctorName,
        string  memory _ipfsHash,
        bytes32 _contentHash
    ) external returns (string memory) {
        _recordCounter++;
        string memory rid = string(abi.encodePacked("REC-", _toString(_recordCounter)));

        records[rid] = Record({
            recordId:     rid,
            patient:      _patient,
            recordType:   _recordType,
            hospitalName: _hospitalName,
            doctorName:   _doctorName,
            ipfsHash:     _ipfsHash,
            contentHash:  _contentHash,
            uploadedAt:   block.timestamp,
            exists:       true
        });

        patientRecords[_patient].push(rid);

        emit RecordUploaded(_patient, rid, _ipfsHash, block.timestamp);
        return rid;
    }

    function verifyRecord(string memory _recordId, bytes32 _contentHash)
        external returns (bool)
    {
        require(records[_recordId].exists, "Record not found");
        bool tamperFree = records[_recordId].contentHash == _contentHash;
        emit RecordVerified(_recordId, tamperFree, block.timestamp);
        return tamperFree;
    }

    function getPatientRecords(address _patient)
        external view returns (string[] memory)
    {
        return patientRecords[_patient];
    }

    function getRecord(string memory _recordId)
        external view returns (Record memory)
    {
        require(records[_recordId].exists, "Record not found");
        return records[_recordId];
    }

    // uint → string helper
    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) { digits++; temp /= 10; }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits--;
            buffer[digits] = bytes1(uint8(48 + (value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}

// ─────────────────────────────────────────────
// 3. ACCESS CONTROL
// ─────────────────────────────────────────────
contract MediChainAccess {
    struct AccessEntry {
        address grantedTo;     // doctor or hospital wallet
        string  role;          // "doctor" | "hospital" | "insurance"
        bool    active;
        uint256 grantedAt;
        uint256 revokedAt;
    }

    // patient → grantedTo → AccessEntry
    mapping(address => mapping(address => AccessEntry)) public accessMap;
    // patient → list of addresses they have granted
    mapping(address => address[]) private accessList;

    event AccessGranted(address indexed patient, address indexed grantedTo, string role, uint256 timestamp);
    event AccessRevoked(address indexed patient, address indexed revokedFrom, uint256 timestamp);

    function grantAccess(address _to, string memory _role) external {
        require(_to != msg.sender, "Cannot grant to self");

        if (accessMap[msg.sender][_to].grantedAt == 0) {
            accessList[msg.sender].push(_to);
        }

        accessMap[msg.sender][_to] = AccessEntry({
            grantedTo: _to,
            role:      _role,
            active:    true,
            grantedAt: block.timestamp,
            revokedAt: 0
        });

        emit AccessGranted(msg.sender, _to, _role, block.timestamp);
    }

    function revokeAccess(address _from) external {
        require(accessMap[msg.sender][_from].active, "No active access");
        accessMap[msg.sender][_from].active    = false;
        accessMap[msg.sender][_from].revokedAt = block.timestamp;
        emit AccessRevoked(msg.sender, _from, block.timestamp);
    }

    function hasAccess(address _patient, address _viewer)
        external view returns (bool)
    {
        return accessMap[_patient][_viewer].active;
    }

    function getAccessList(address _patient)
        external view returns (AccessEntry[] memory)
    {
        address[] memory list = accessList[_patient];
        AccessEntry[] memory entries = new AccessEntry[](list.length);
        for (uint i = 0; i < list.length; i++) {
            entries[i] = accessMap[_patient][list[i]];
        }
        return entries;
    }
}
