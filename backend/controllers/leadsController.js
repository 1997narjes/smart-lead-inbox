const Lead = require("../models/Lead");
const axios = require("axios");

exports.createLead = async (req, res) => {
  try {
    const { customerName, customerEmail, message } = req.body;
    const lead = await Lead.create({ customerName, customerEmail, message });
    analyzeWithAI(lead.id, message);
    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

async function analyzeWithAI(leadId, message) {
  try {
    const response = await axios.post(
      `${process.env.AI_SERVICE_URL}/analyze`,
      { message }
    );
    await Lead.update(
      {
        requestType: response.data.request_type,
        urgency: response.data.urgency,
        sentiment: response.data.sentiment,
        suggestedSolution: response.data.solution,
        draftResponse: response.data.response,
        status: "en_cours",
      },
      { where: { id: leadId } }
    );
  } catch (error) {
    console.error("Erreur IA:", error.message);
  }
}

exports.getLeads = async (req, res) => {
  const leads = await Lead.findAll({ order: [["createdAt", "DESC"]] });
  res.json(leads);
};

exports.getLeadById = async (req, res) => {
  const lead = await Lead.findByPk(req.params.id);
  res.json(lead);
};

exports.updateLeadStatus = async (req, res) => {
  await Lead.update(
    { status: req.body.status },
    { where: { id: req.params.id } }
  );
  const lead = await Lead.findByPk(req.params.id);
  res.json(lead);
};