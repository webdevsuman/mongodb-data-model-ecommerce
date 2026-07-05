import seedDatabase from "../utils/seeder.js";

class SeederController {
  async seed(req, res) {
    try {
      const result = await seedDatabase();
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export default new SeederController();
