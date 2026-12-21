
import { afterAll, describe, expect, it } from "vitest";
import { pool } from "../../src/infrastructure/database/connection.ts";

describe("Migración - Planning", () => {
  it("debería crear la tabla plannings con todas sus columnas", async () => {
    const resultado = await pool.query(`
      SELECT column_name
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = 'plannings'
    `);

    const columnas = resultado.rows.map((fila) => fila.column_name);

    expect(columnas).toEqual(
      expect.arrayContaining([
        "id",
        "title",
        "description",
        "category",
        "location",
        "target_date",
        "estimated_budget",
      ])
    );

    expect(columnas).toHaveLength(7);
  });

  it("debería tener las restricciones de categoría y presupuesto", async () => {
    const resultado = await pool.query(`
      SELECT constraint_name
      FROM information_schema.table_constraints
      WHERE table_schema = 'public'
      AND table_name = 'plannings'
    `);

    const restricciones = resultado.rows.map(
      (fila) => fila.constraint_name
    );

    expect(restricciones).toContain("valid_planning_category");
    expect(restricciones).toContain("valid_estimated_budget");
  });

  it("debería rechazar categorías inválidas", async () => {
    await expect(
      pool.query(
        `INSERT INTO plannings
          (title, description, category, location, target_date)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          "Test migración",
          "Categoría inválida",
          "invalid",
          "Bahía Blanca",
          "2027-01-15T12:00:00.000Z",
        ]
      )
    ).rejects.toMatchObject({
      code: "23514",
    });
  });

  it("debería rechazar presupuestos negativos", async () => {
    await expect(
      pool.query(
        `INSERT INTO plannings
          (title, description, category, location, target_date, estimated_budget)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          "Test migración",
          "Presupuesto negativo",
          "study",
          "Bahía Blanca",
          "2027-01-15T12:00:00.000Z",
          -100,
        ]
      )
    ).rejects.toMatchObject({
      code: "23514",
    });
  });
});

afterAll(async () => {
  await pool.end();
});
