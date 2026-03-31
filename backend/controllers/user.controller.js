import { User } from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import getDataUri from '../utils/dataUri.js';
import cloudinary from '../utils/cloudinary.js';


export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;

        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: 'something is missing.',
                success: false,
            });
        };
        const file = req.file;
        let cloudResponse;
        let resumeOriginalName;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists with this email.',
                success: false,
            })
        }

        if (file) {
            const fileUri = getDataUri(file);
            cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "raw",
                folder: "resumes",
                format: "pdf"
            });
            resumeOriginalName = file.originalname;
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {
                profilePhoto: cloudResponse?.secure_url,
                resume: cloudResponse?.secure_url,
                resumeOriginalName: resumeOriginalName,
            }
        });
        return res.status(201).json({
            message: 'Account created successfully.',
            success: true,
        });
    } catch (error) {
        console.log(error);
    }
}
export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: 'something is missing.',
                success: false,
            });
        };
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: 'Incorrect email or password.',
                success: false,
            })
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                message: 'Incorrect email or password.',
                success: false,
            })
        };
        // check if role is correct
        if (role !== user.role) {
            return res.status(400).json({
                message: 'Account dosnot exist with this role.',
                success: false,
            })
        };

        const tokenData = {
            UserId: user._id,
        }
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        }

        return res.status(200).cookie('token', token, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'strict' }).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true,
        })

    } catch (error) {
        console.log(error);

    }
}
export const logout = async (req, res) => {
    try {
        return res.status(200).cookie('token', '', { maxAge: 0 }).json({
            message: 'logout successfullY.',
            success: true,
        });
    } catch (error) {
        console.log(error);
    }
}
export const updateProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const file = req.file;
        let cloudResponse;
        if (file) {
            //cloudinary logic come here
            const fileUri = getDataUri(file);
            cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        }




        let skillsArray;
        if (skills) {
            skillsArray = skills.split(',');
        }
        const UserId = req.id; // from auth middleware
        let user = await User.findById(UserId);

        if (!user) {
            return res.status(400).json({
                message: 'User not found.',
                success: false,
            })
        }
        // update user data
        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio) user.profile.bio = bio;
        if (skills) user.profile.skills = skillsArray;

        // resume come here
        if (cloudResponse) {
            user.profile.resume = cloudResponse.secure_url // save cloudnary url
            user.profile.resumeOriginalName = file.originalname // save the orignal file name

        }

        await user.save();

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        }
        return res.status(200).json({
            message: 'Profile updated successfully.',
            user,
            success: true,

        })

    } catch (error) {
        console.log(error);
    }
}