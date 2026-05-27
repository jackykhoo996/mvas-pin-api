require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/request-pin", async (req, res) => {

  try {

    const { msisdn } = req.body;

    const apiUrl =
      `https://m.bolo2vas102.click/c/pin/297170/4033` +
      `?msisdn=${msisdn}` +
      `&token=${process.env.CP_TOKEN}`;

    console.log("REQUEST URL:", apiUrl);

    const response = await axios.get(apiUrl);

    console.log("PIN RESPONSE:", response.data);

    if (response.data.txid) {

      return res.json({
        success: true,
        txid: response.data.txid,
        message: "OTP Sent"
      });

    }

    return res.json({
      success: false,
      message: response.data.msg || "OTP Not Sent"
    });

  } catch (err) {

    console.log(err);

    return res.json({
      success: false,
      message: "Server Error"
    });

  }

});

app.listen(3000, () => {
  console.log("Request PIN server running on port 3000");
});