
import { afterEach, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../../src/app.ts";
import { pool } from "../../src/infrastructure/database/connection.ts";

const idsCreados: number[] = [];

afterEach(async () => {
  if (idsCreados.length > 0) {
    await pool.query(
      "DELETE FROM plannings WHERE id = ANY($1::int[])",
      [idsCreados]
    );

    idsCreados.length = 0;
  }
});

describe("Integración - Planning", () => {
  it("debería crear una planificación y guardarla en PostgreSQL", async () => {
    const planningData = {
      title: "Test de integración",
      description: "Probando las capas del backend",
      category: "study",
      location: "Bahía Blanca",
      targetDate: "2027-01-15T12:00:00.000Z",
      estimatedBudget: 50000,
    };

    // Enviamos una petición HTTP real al backend
    const response = await request(app)
      .post("/plannings")
      .send(planningData);

    // Guardamos el ID para eliminar el registro después del test
    if (response.body.id) {
      idsCreados.push(response.body.id);
    }

    // Verificamos la respuesta HTTP
    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.title).toBe(planningData.title);

    // Consultamos PostgreSQL para verificar la persistencia
    const resultado = await pool.query(
      "SELECT * FROM plannings WHERE id = $1",
      [response.body.id]
    );

    expect(resultado.rows).toHaveLength(1);

    const planningGuardada = resultado.rows[0];

    expect(planningGuardada.title).toBe(planningData.title);
    expect(planningGuardada.description).toBe(planningData.description);
    expect(planningGuardada.category).toBe(planningData.category);
    expect(planningGuardada.location).toBe(planningData.location);
    expect(Number(planningGuardada.estimated_budget)).toBe(
      planningData.estimatedBudget
    );
  });
});
