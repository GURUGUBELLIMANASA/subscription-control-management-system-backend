
const {
    createPlan,
    getAllPlans,
    getAllAdminPlans,
    updatePlan,
    deactivatePlan,
    reactivatePlan
} = require("../services/planService");

// Create Plan
const create = async (req, res) => {
    try {
        const plan = await createPlan(req.body);
        res.status(201).json({
            message: "Plan created successfully",
            data: plan
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get Active Plans
const getAll = async (req, res) => {
    try {
        const plans = await getAllPlans();
        res.status(200).json({ data: plans });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Plans for Admin
const getAllAdmin = async (req, res) => {
    try {
        const plans = await getAllAdminPlans();
        res.status(200).json({ data: plans });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Plan
const update = async (req, res) => {
    try {
        const plan = await updatePlan(req.params.id, req.body);
        res.status(200).json({
            message: "Plan updated successfully",
            data: plan
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Deactivate Plan
const deactivate = async (req, res) => {
    try {
        const plan = await deactivatePlan(req.params.id);
        res.status(200).json({
            message: "Plan deactivated successfully",
            data: plan
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Reactivate Plan
const reactivate = async (req, res) => {
    try {
        const plan = await reactivatePlan(req.params.id);
        res.status(200).json({
            message: "Plan reactivated successfully",
            data: plan
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    create,
    getAll,
    getAllAdmin,
    update,
    deactivate,
    reactivate
};

