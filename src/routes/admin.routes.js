const express = require('express');
const authorizaRoles = require('../middlewares/rabc.middlewares');

const router = express.Router();

router.get('/dashboard', authorizaRoles('admin', 'editor'), (req, res) => {
    res.json({ 
        success: true, 
        message: 'Welcome to the admin dashboard',
        data: req.user
     });
});
// router.get('/dashboard', (req, res) => {
//     res.json({ 
//         success: true, 
//         message: 'Welcome to the admin dashboard',
//         data: req.user
//      });
// });

router.delete('/danger-zone', authorizaRoles('admin'), (req, res) => {
    res.json({ 
        success: true, 
        message: 'Danger zone accessed - only admins can see this',
        data: req.user
     });
});
module.exports = router;