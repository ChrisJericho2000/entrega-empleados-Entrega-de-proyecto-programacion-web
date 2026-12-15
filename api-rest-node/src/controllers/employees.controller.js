import { pool } from '../db.js';

// 1. Obtener todos los empleados
export const getEmployees = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM empleados');
        res.json(rows);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// 2. Obtener un empleado por nss
export const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('SELECT * FROM empleados WHERE nss = ?', [id]);

        if (rows.length <= 0) return res.status(404).json({ message: 'Empleado no encontrado' });

        res.json(rows[0]);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// 3. Crear un empleado
export const createEmployee = async (req, res) => {
    try {
        const { nombreEmpleado, nss, fechaNac, dir, sexo } = req.body;
        await pool.query(
            'INSERT INTO empleados (nombreEmpleado, nss, fechaNac, dir, sexo) VALUES (?, ?, ?, ?, ?)',
            [nombreEmpleado, nss, fechaNac, dir, sexo]
        );
        res.status(201).json({
            nombreEmpleado,
            nss,
            fechaNac,
            dir,
            sexo
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// 4. Actualizar un empleado por nss
export const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombreEmpleado, fechaNac, dir, sexo } = req.body;

        const [result] = await pool.query(
            `UPDATE empleados 
             SET nombreEmpleado = IFNULL(?, nombreEmpleado),
                 fechaNac = IFNULL(?, fechaNac),
                 dir = IFNULL(?, dir),
                 sexo = IFNULL(?, sexo)
             WHERE nss = ?`,
            [nombreEmpleado, fechaNac, dir, sexo, id]
        );

        if (result.affectedRows === 0) return res.status(404).json({ message: 'Empleado no encontrado' });

        const [rows] = await pool.query('SELECT * FROM empleados WHERE nss = ?', [id]);
        res.json(rows[0]);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};

// 5. Eliminar un empleado por nss
export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await pool.query('DELETE FROM empleados WHERE nss = ?', [id]);

        if (result.affectedRows <= 0) return res.status(404).json({ message: 'Empleado no encontrado' });

        res.sendStatus(204);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};