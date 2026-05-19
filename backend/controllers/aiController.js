exports.analyzeComplaint = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    // In a real scenario, this would call an external AI API like OpenAI or Google Gemini.
    // For this assessment, we mock the AI responses based on keywords in the description or category.
    
    let priority = "Normal";
    let department = "General";
    let summary = description ? description.substring(0, 50) + "..." : "No description provided.";
    let responseMessage = "Your complaint has been registered and is being reviewed.";

    const text = `${title} ${description} ${category}`.toLowerCase();

    // Priority Detection
    if (text.includes("electricity") || text.includes("fire") || text.includes("short circuit") || text.includes("danger") || text.includes("high priority")) {
        priority = "High priority alert";
    }

    // Department Suggestion
    if (text.includes("water leakage") || text.includes("water") || text.includes("pipeline")) {
        department = "Water department suggestion";
    } else if (text.includes("garbage") || text.includes("sanitation") || text.includes("waste")) {
        department = "Sanitation department";
    }

    // Complaint Summary (Mock for long text)
    if (description && description.length > 30) {
        summary = "AI-generated summary: " + description.substring(0, 30) + "...";
    }

    res.status(200).json({
        priority,
        department,
        summary,
        responseMessage
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
