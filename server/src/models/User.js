// import mongoose from 'mongoose'
// import bcrypt from 'bcryptjs'
// import validator from 'validator'

// const userSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     username: { type: String, unique: true, lowercase: true, trim: true },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       validate: [validator.isEmail, 'Please provide a valid email'],
//     },
//     password: { type: String, required: true, minlength: 6, select: false },
//     avatar: String,
//     role: { type: String, default: 'user' },
//   },
//   { timestamps: true },
// )

// userSchema.pre('save', async function hashPassword(next) {
//   if (!this.isModified('password')) return next()
//   this.password = await bcrypt.hash(this.password, 12)
//   if (!this.username) this.username = this.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase()
//   next()
// })

// userSchema.methods.matchPassword = function matchPassword(password) {
//   return bcrypt.compare(password, this.password)
// }

// export default mongoose.model('User', userSchema)



import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import validator from 'validator'

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, unique: true, lowercase: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, 'Please provide a valid email'],
    },
    password: { type: String, required: true, minlength: 6, select: false },
    avatar: String,
    role: { type: String, default: 'user' },
  },
  { timestamps: true },
)

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return
  this.password = await bcrypt.hash(this.password, 12)
  if (!this.username) this.username = this.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase()
})

userSchema.methods.matchPassword = function matchPassword(password) {
  return bcrypt.compare(password, this.password)
}

export default mongoose.model('User', userSchema)