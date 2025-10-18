import UserModel from "../models/userModel.js";
import { compare, hash } from "../utils/hashUtil.js";
import { jwtSignUtil } from "../utils/jwtSignUtil.js";

export const register = async (req, res) => {
	try {
		const request = req.body;

		const hashPassword = hash(request.password);

		await UserModel.create({
			username: request.username,
			email: request.email,
			password: hashPassword, 
		});

		// Mengirim respons sukses. Status 201 berarti "Created".
		res.status(201).json({
			message: "Berhasil register, silahkan login",
			data: null,
		});
	} catch (error) {
		// Jika terjadi error (misal: email sudah terdaftar), kirim respons error.
		res.status(500).json({
			message: error.message,
			data: null,
		});
	}
};

// ... (kode method register Anda ada di atas ini)

export const login = async (req, res) => {
	try {
		const request = req.body;

		// Langkah 1: Cari user di database berdasarkan email yang diinput.
		const user = await UserModel.findOne({ email: request.email });

		// Langkah 2: Jika user tidak ditemukan, kirim respons error Unauthorized (401).
		if (!user) {
			return res.status(401).json({
				message: "Email atau password salah",
				data: null,
			});
		}

		// Langkah 3: Bandingkan password yang diinput dengan hash di database.
		// Inilah penggunaan fungsi 'compare' yang sudah kita buat!
		const isPasswordMatch = compare(request.password, user.password);

		// Langkah 4: Jika password tidak cocok, kirim respons error yang sama.
		if (!isPasswordMatch) {
			return res.status(401).json({
				message: "Email atau password salah",
				data: null,
			});
		}

		// Langkah 5: Jika semua cocok, login berhasil! Kirim respons sukses (200).
		return res.status(200).json({
			message: "Login berhasil",
			data: {
				username: user.username,
				email: user.email,
				// Nanti kita akan ganti "TOKEN" ini dengan JSON Web Token (JWT) asli.
				token: jwtSignUtil(user),
			},
		});

	} catch (error) {
		res.status(500).json({
			message: error.message,
			data: null,
		});
	}
};