class HomeController {
  getHome(req, res) {
    return res.json({
      message: "MongoDB E-commerce Aggregation APIs are running.",
      seed_endpoint: "/api/seed",
      available_endpoints: {
        lookup: "/api/queries/lookup/q1 to q10",
        group: "/api/queries/group/q11 to q20",
        combined: "/api/queries/combined/q21 to q30",
      },
    });
  }
}

export default new HomeController();
