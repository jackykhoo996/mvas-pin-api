require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.post("/verify-pin", async (req, res) => {

  try {

    const { msisdn, pin, txid } = req.body;

    const apiUrl =
      `https://m.bolo2vas102.click/c/otp/297170/4033` +
      `?msisdn=${msisdn}` +
      `&otp=${pin}` +
      `&txid=${txid}` +
      `&token=${process.env.CP_TOKEN}`;

    console.log("VERIFY URL:", apiUrl);

    const response = await axios.get(apiUrl);

    console.log("VERIFY RESPONSE:", response.data);

    if (response.data.stateCode == 0) {

      return res.json({
        success: true,
        message: "OTP Verified"
      });

    }

    return res.json({
      success: false,
      message: response.data.msg || "OTP Failed"
    });

  } catch (err) {

    console.log(err);

    return res.json({
      success: false,
      message: "Server Error"
    });

  }

});

app.listen(3001, () => {
  console.log("Verify PIN server running on port 3001");
});