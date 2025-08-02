import {nanoid} from 'nanoid';
import URL from '../models/url.model.js';

async function createShortUrl(req, res) {
    const body = req.body;
    if(!body.url)return res.status(400).send({message:"Url is required"});
    const shortID = nanoid(8);
    await URL.create({ 
        shortId: shortID,
        redirectedUrl: body.url,
        visitHistory: []
    });
    return res.json({id:shortID});
}
async function handleAnalytics(req, res) {
    const shortId = req.params.shortId;
    const urlEntry = await URL.findOne({ shortId: shortId });
    return res.json({
        totalClicks: urlEntry.visitHistory.length,
        analytics: urlEntry.visitHistory
    });
}


export {createShortUrl, handleAnalytics};