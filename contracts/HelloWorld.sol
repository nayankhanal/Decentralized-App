// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract HelloWorld {
    string public message = "Hello world kxa!";

    function setMessage(string memory _newMessage) public {
        message = _newMessage;
    }
}