const express = require('express');
const router = express.Router();
const placement = require('../models/Placement');
const PlacementController=require('../Controllers/placementContollers');

router.post('/createPlacement',PlacementController.createplacement);
router.get('/getsPlacementAll',PlacementController.getPlacementGetAll);

module.exports = router;