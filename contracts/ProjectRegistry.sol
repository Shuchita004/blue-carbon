
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProjectRegistry {

    struct Project {
        string name;
        string ipfsCID;
        bool verified;
    }

    Project[] public projects;

    function registerProject(string memory name, string memory cid) public {

        projects.push(Project(name,cid,false));

    }

    function verifyProject(uint id) public {

        projects[id].verified = true;

    }

}