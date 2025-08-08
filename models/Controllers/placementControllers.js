const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const placement = require('../models/placement');
const placement = require('../Placement');

const createplacement = async(req,res) => {
    try{
        const placement = new Placement(req.body);
        await placement.save();
        res.status(201).json(placement);
    }catch (error) {
        res.status(400).json ({message: error.message});
    }
};

const getplacementGetAll = async(req,res) => {
    try{
        const placement = await Placement.find();
        res.status(200).json(placement);
    }catch (error) {
        res.status(500).json ({message: error.message});
    }
};
module.exports = {createplacement, get}


