const {resolve} = require('node:path');
const express = require('express');


const uploadPath = express.static(resolve(__dirname, '..', '..', 'uploads'));

module.exports = uploadPath;