import Evaluation from "../models/evaluations.js";

export const getAllEvaluations = async (req, res) => {
    try {
        const data = await Evaluation.findAll();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving evaluations",
            error: error.message
        }); 
    }
}

export const createEvaluation = async (req, res) => {
    const { firstname, lastname, departement, yearsInCompany, scores } = req.body;
    try {
        const data = await Evaluation.create({
            firstname,
            lastname,
            departement,
            yearsInCompany,
            scores
        })
        const scoresArray = Object.values(scores);
        const sum = scoresArray.reduce((acc, score) => acc + score, 0);
        const averageScore = sum / scoresArray.length;

        res.status(201).json({
            evaluation: data,
            summary: {
                averageNumericScore: averageScore,
                averageCategory: calculateAverageScore(averageScore),
                message: "Thank you for your input. Your evaluation has been submitted successfully and will be reviewed"
            }
        });
    } catch (error) {
        res.status(500).json({
            message: "Error creating evaluation",
            error: error.message
        });
    }
}

function calculateAverageScore(scores) {
    if( scores >= 4.5) return "Excellent";
    if( scores >= 3.5) return "Good";
    if( scores >= 2.5) return "Average";
    if( scores >= 1.5) return "Below Average";
    return "Poor";
}