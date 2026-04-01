// import type { Request, Response } from 'express';
// import pool from '../config/db.ts';
export {};
// // Получить всех администраторов
// export const getAdmins = async (req: Request, res: Response) => {
//   try {
//     const result = await pool.query('SELECT id, user_name, admin FROM Admin');
//     res.status(200).json(result.rows);
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };
// // Обновить администратора
// export const updateAdmin = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { user_name, admin, password } = req.body;
//     const result = await pool.query(
//       'UPDATE Admin SET user_name = $1, admin = $2, password = $3 WHERE id = $4 RETURNING id, user_name, admin',
//       [user_name, admin, password, id]
//     );
//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Admin not found' });
//     }
//     res.status(200).json(result.rows[0]);
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };
// // Аутентификация администратора
// export const loginAdmin = async (req: Request, res: Response) => {
//   try {
//     const { user_name, password } = req.body;
//     const result = await pool.query(
//       'SELECT id, user_name, admin FROM Admin WHERE user_name = $1 AND password = $2',
//       [user_name, password]
//     );
//     if (result.rows.length === 0) {
//       return res.status(401).json({ error: 'Invalid credentials' });
//     }
//     res.status(200).json({
//       message: 'Login successful',
//       admin: result.rows[0]
//     });
//   } catch (error: any) {
//     res.status(500).json({ error: error.message });
//   }
// };
// export default {
//   getAdmins,
//   updateAdmin,
//   loginAdmin
// };
//# sourceMappingURL=adminController.js.map