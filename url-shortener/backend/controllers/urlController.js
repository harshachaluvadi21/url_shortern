import { urlModel } from '../models/urlModel.js';
import { nanoid } from 'nanoid';

// Validate URL format
const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
};

export const createShortUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;
    
    if (!originalUrl) {
      return res.status(400).json({ message: 'URL is required' });
    }
    
    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ message: 'Invalid URL format' });
    }
    
    const shortCode = nanoid(8);
    await urlModel.createUrl(originalUrl, shortCode);
    
    const newUrl = await urlModel.findByShortCode(shortCode);
    
    res.status(201).json(newUrl);
  } catch (error) {
    next(error);
  }
};

export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    
    const url = await urlModel.findByShortCode(shortCode);
    
    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }
    
    await urlModel.incrementClicks(url.id);
    
    res.redirect(url.original_url);
  } catch (error) {
    next(error);
  }
};

export const getAllUrls = async (req, res, next) => {
  try {
    const urls = await urlModel.getAllUrls();
    res.json(urls);
  } catch (error) {
    next(error);
  }
};

export const updateUrl = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { originalUrl } = req.body;
    
    if (!originalUrl) {
      return res.status(400).json({ message: 'Original URL is required' });
    }
    
    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ message: 'Invalid URL format' });
    }
    
    const existing = await urlModel.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'URL not found' });
    }
    
    await urlModel.updateUrl(id, originalUrl);
    const updatedUrl = await urlModel.findById(id);
    
    res.json(updatedUrl);
  } catch (error) {
    next(error);
  }
};

export const deleteUrl = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const existing = await urlModel.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'URL not found' });
    }
    
    await urlModel.deleteUrl(id);
    
    res.json({ message: 'URL deleted successfully' });
  } catch (error) {
    next(error);
  }
};

export const getUrlStats = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const url = await urlModel.findById(id);
    
    if (!url) {
      return res.status(404).json({ message: 'URL not found' });
    }
    
    res.json({
      originalUrl: url.original_url,
      shortUrl: `${req.protocol}://${req.get('host')}/${url.short_code}`,
      clicks: url.clicks,
      createdAt: url.created_at
    });
  } catch (error) {
    next(error);
  }
};
