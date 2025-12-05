const Polls = require('../models/polls.model');
const express = require('express');
const pollRoutes = express.Router();
pollRoutes.put("/create", async (req, res) => {
  const body = req.body;
  try {
  const question = body.question || body.Question;
  const option1  = body.option1  || body.Option1;
  const option2  = body.option2  || body.Option2;
  const option3  = body.option3  || body.Option3;
  const option4  = body.option4  || body.Option4;

    // 1. Empty/blank check
    if (
      !question.trim() ||
      !option1.trim() ||
      !option2.trim() ||
      !option3.trim() ||
      !option4.trim()
    ) {
      return res.status(400).json({ error: "EMPTY" }); // placeholder
    }

    // 2. Duplicate check (case + space insensitive)
    const options = [option1, option2, option3, option4].map((o) =>
      o.trim().toLowerCase()
    );

    if (new Set(options).size !== options.length) {
      return res.status(400).json({ error: "DUPLICATE" }); // placeholder
    }

    // 3. Delete old poll
    await Polls.deleteMany({});

    // 4. Create new poll
    await Polls.create({
      question,
      option1,
      option2,
      option3,
      option4
    });

    // 5. Success
    return res.status(201).json({ message: "SUCCESS" }); // placeholder

  } catch (error) {
    return res.status(400).json({ error: "ERR" }); // placeholder
  }
});

pollRoutes.get("/fetch",async(req,res)=>{
  console.log("poll fetched");
    try{
        const data = await Polls.findOne({})
        if(data){
            return res.status(200).send(data);
        }else{
            return res.status(400).json({error: "No data forund create poll first"});
        }

    }catch(err){
            return res.status(400).json({error: "something went wrong"});
    }
})

pollRoutes.patch("/updateVotes", async (req, res) => {
  try {
    const { selectedOption } = req.body;

    if (
      selectedOption !== "option1" &&
      selectedOption !== "option2" &&
      selectedOption !== "option3" &&
      selectedOption !== "option4"
    ) {
      return res.status(400).json({ error: "error aa gya bhai" });
    }

    const poll = await Polls.findOne();
    if (!poll) {
      return res.status(400).json({ message: "Poll not found" });
    }

    if (selectedOption == "option1") {
      poll.option1Votes += 1;
    } else if (selectedOption == "option2") {
      poll.option2Votes += 1;
    } else if (selectedOption == "option3") {
      poll.option3Votes += 1;
    } else if (selectedOption == "option4") {
      poll.option4Votes += 1;
    }

    const total =
      poll.option1Votes +
      poll.option2Votes +
      poll.option3Votes +
      poll.option4Votes;

    // FIX 1: toFixed ko Number() me wrap kiya
    poll.option1Percentage = Number(
      ((100 * poll.option1Votes) / total).toFixed(2)
    );
    poll.option2Percentage = Number(
      ((100 * poll.option2Votes) / total).toFixed(2)
    );
    poll.option3Percentage = Number(
      ((100 * poll.option3Votes) / total).toFixed(2)
    );
    poll.option4Percentage = Number(
      ((100 * poll.option4Votes) / total).toFixed(2)
    );

    // FIX 2: await + then mix hata diya
    await poll.save();
    console.log("votes")
    return res.status(200).json({ message: "voted" });
  } catch (err) {
    return res.status(400).json({ error: "error aa gya bhai" });
  }
});

module.exports = pollRoutes;