import Url from "../models/Url.js";
import { nanoid } from "nanoid";
import validUrl from "valid-url";

export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    // validate URL
    if (!validUrl.isUri(originalUrl)) {
      return res.status(400).json({
        message: "Invalid URL",
      });
    }

    // generate short code
    const shortCode = nanoid(6);

    // save to database
    const newUrl = await Url.create({
      originalUrl,
      shortCode,
    });

    // create full short URL
    const shortUrl = `${process.env.BASE_URL}/api/url/${shortCode}`;

    res.status(201).json({
      success: true,
      data: newUrl,
      shortUrl,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    // find matching URL
    const url = await Url.findOne({ shortCode });

    // if URL not found
    if (!url) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    // increase click count
    url.clicks += 1;

    await url.save();

    // redirect user
    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
