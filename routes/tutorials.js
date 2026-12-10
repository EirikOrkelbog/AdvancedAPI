var express = require("express");
var router = express.Router();
var TutorialService = require("../services/TutorialService");
var db = require("../models");
var tutorialService = new TutorialService(db);
const { Op } = require("sequelize");

const getPagination = (page, size) => {
  const limit = size ? +size : 5;
  const offset = page ? (page - 1) * limit : 0;
  return { limit, offset };
};

router.get("/", async function (req, res, next) {
  const { sort, title, description, published, page, size } = req.query;
  const order = sort ? sort.split(",").map((pair) => pair.split(":")) : [];
  const pagination = getPagination(page, size);
  const titleCondition = title ? { title: { [Op.like]: `%${title}%` } } : null;
  const descCondition = description
    ? {
        [Op.or]: description
          .trim()
          .split(/\s+/)
          .map((word) => ({
            description: { [Op.like]: `%${word}%` },
          })),
      }
    : null;
  const publishedCondition = published
    ? { published: { [Op.like]: `%${published}%` } }
    : null;
  const condition = {
    [Op.and]: [titleCondition, descCondition, publishedCondition],
  };
  const tutorials = await tutorialService.getAll(condition, order, pagination);
  res.render("tutorials", { tutorials: tutorials });
});

module.exports = router;
