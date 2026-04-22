// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleStorage
 * @dev A simple contract for storing a value and a message.
 */
contract SimpleStorage {
    uint256 public value;
    string public message;

    event ValueUpdated(uint256 newValue);
    event MessageUpdated(string newMessage);

    /**
     * @dev Sets the stored value.
     * @param _value The new value to store.
     */
    function setValue(uint256 _value) public {
        value = _value;
        emit ValueUpdated(_value);
    }

    /**
     * @dev Sets the stored message.
     * @param _msg The new message to store.
     */
    function setMessage(string memory _msg) public {
        message = _msg;
        emit MessageUpdated(_msg);
    }
}
