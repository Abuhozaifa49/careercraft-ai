// import mongoose from 'mongoose'

// export async function connectDB() {
//   const uri = process.env.MONGO_URI || process.env.MONGODB_URI
//   if (!uri) {
//     console.warn('MONGO_URI is missing. API is running, but database-backed routes need MongoDB Atlas or a local MongoDB URI.')
//     return
//   }
//   try {
//     await mongoose.connect(uri)
//     console.log('MongoDB connected')
//   } catch (error) {
//     console.error(`MongoDB connection failed: ${error.message}`)
//     process.exit(1)
//   }
// }



import mongoose from 'mongoose'

export async function connectDB() {
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI
  if (!uri) {
    console.warn('MONGO_URI is missing.')
    return
  }
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4, // IPv4 force karo
    })
    console.log('MongoDB connected')
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`)
    process.exit(1)
  }
}