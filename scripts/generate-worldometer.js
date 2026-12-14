'use strict';

const path = require('path');
const { generateWorldometerFile } = require('../src/worldometer');

generateWorldometerFile(path.resolve(__dirname, '..'));
