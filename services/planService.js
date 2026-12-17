
const Plan = require("../models/Plan");

// Create a new plan
const createPlan = async (planData) => {
    const { name, description, price, duration } = planData;

    const plan = await Plan.create({
        name,
        description,
        price,
        duration
    });

    return plan;
};

// Get all active plans
const getAllPlans = async () => {
    const plans = await Plan.find({ isActive: true });

    return plans;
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

module.exports = {
    createPlan,
    getAllPlans,
    updatePlan,
    deactivatePlan
};
