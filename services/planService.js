
const Plan = require("../models/Plan");

// Create a new plan
const createPlan = async (planData) => {
    const { name, description, price, duration } = planData;

    return await Plan.create({
        name,
        description,
        price,
        duration
    });
};

// Get all active plans (for users)
const getAllPlans = async () => {
    return await Plan.find({ isActive: true });
};

// Get all plans (for admin)
const getAllAdminPlans = async () => {
    return await Plan.find();
};

// Update a plan
const updatePlan = async (planId, updateData) => {
    const plan = await Plan.findByIdAndUpdate(
        planId,
        updateData,
        { new: true, runValidators: true }
    );

    if (!plan) {
        throw new Error("Plan not found");
    }

    return plan;
};

// Deactivate a plan
const deactivatePlan = async (planId) => {
    const plan = await Plan.findByIdAndUpdate(
        planId,
        { isActive: false },
        { new: true }
    );

    if (!plan) {
        throw new Error("Plan not found");
    }

    return plan;
};

// Reactivate a plan
const reactivatePlan = async (planId) => {
    const plan = await Plan.findByIdAndUpdate(
        planId,
        { isActive: true },
        { new: true }
    );

    if (!plan) {
        throw new Error("Plan not found");
    }

    return plan;
};

module.exports = {
    createPlan,
    getAllPlans,
    getAllAdminPlans,
    updatePlan,
    deactivatePlan,
    reactivatePlan
};
