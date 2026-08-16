require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 3000;
const PUBLIC_DNS_SERVERS = ['8.8.8.8', '1.1.1.1'];

const getSrvHostname = (uri) => {
  const withoutScheme = uri.replace(/^mongodb\+srv:\/\//, '');
  const hostname = withoutScheme.split('@').pop().split('/')[0];
  return hostname;
};

const ensureSrvResolution = async (uri) => {
  if (!uri || !uri.startsWith('mongodb+srv://')) return;

  const hostname = getSrvHostname(uri);
  try {
    await dns.promises.resolveSrv(`_mongodb._tcp.${hostname}`);
  } catch (error) {
    dns.setServers(PUBLIC_DNS_SERVERS);
    await dns.promises.resolveSrv(`_mongodb._tcp.${hostname}`);
  }
};

const connectDB = async (retryCount = 0) => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    await ensureSrvResolution(uri);

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
      maxPoolSize: 10,
      retryWrites: true,
      retryReads: true,
    });

    console.log('MongoDB Connected Successfully');
    return mongoose.connection;
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);

    await mongoose.disconnect().catch(() => {});

    if (retryCount < MAX_RETRIES) {
      const retryNumber = retryCount + 1;
      console.log(`Retrying connection... Retry ${retryNumber} of ${MAX_RETRIES}`);
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      return connectDB(retryCount + 1);
    }

    console.error('MongoDB connection failed after all retries. Check the connection string and network access, then restart the server.');
    process.exit(1);
  }
};

module.exports = connectDB;
