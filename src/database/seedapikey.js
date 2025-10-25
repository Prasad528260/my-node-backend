import { ApiKeyModel, Permission } from '../models/ApiKeyModels.js';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { dbURI } from './index.js';
import Logger from '../core/Logger.js';
/**
 * Generate a random API key
 * @param {number} length - Length of the API key
 * @returns {string} - Generated API key
 */
const generateApiKey = (length = 32) => {
    return crypto.randomBytes(Math.ceil(length / 2))
        .toString('hex')
        .slice(0, length);
};

/**
 * Seed the database with sample API keys
 * @returns {Promise<void>}
 */
const seedApiKeys = async () => {
    try {
        // Connect to the database
        Logger.info('Connecting to MongoDB...');
        await mongoose.connect(dbURI, {
            serverSelectionTimeoutMS: 5000, // 5 seconds timeout
            socketTimeoutMS: 45000, // 45 seconds socket timeout
        });

        Logger.info('✅ Successfully connected to MongoDB');
        // Check if API keys already exist
        const existingKeys = await ApiKeyModel.find({});
        if (existingKeys.length > 0) {
            Logger.info('ℹ️  API keys already exist in the database. Skipping seed.');
            process.exit(0);
        }

        // Create sample API keys
        const sampleApiKeys = [
            {
                key: `api_${generateApiKey(28)}`,
                version: 1,
                permissions: [Permission.GENERAL],
                status: true
            },
            {
                key: `api_${generateApiKey(28)}`,
                version: 1,
                permissions: [Permission.GENERAL],
                status: false // Inactive key for testing
            }
        ];

        // Insert sample API keys
        Logger.info('Starting to seed API keys...');
        const createdKeys = await ApiKeyModel.insertMany(sampleApiKeys);
        
        Logger.info(`✅ Successfully seeded ${createdKeys.length} API keys`);
        Logger.info('📋 Sample API Keys (save these for testing):');
        createdKeys.forEach((key, index) => {
            Logger.info(`🔑 Key #${index + 1}:
               Key: ${key.key}
               Active: ${key.status ? '✅ Yes' : '❌ No'}
               Permissions: ${key.permissions.join(', ')}
               Created At: ${key.createdAt}
            `);
        });

        process.exit(0);
    } catch (error) {
        Logger.error('❌ Error seeding API keys:', error);
        process.exit(1);
    }
};

// Execute the seed function
seedApiKeys();