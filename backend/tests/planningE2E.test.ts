
import { afterEach, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../src/app.ts";
import { pool } from "../src/infrastructure/database/connection.ts";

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

describe("E2E - Planning API", () => {
  it("debería completar el ciclo de vida de una planificación", async () => {
    const planningData = {
      title: "Planificación E2E",
      description: "Prueba del flujo completo de la API",
      category: "study",
      location: "Bahía Blanca",
      targetDate: "2027-02-20T12:00:00.000Z",
      estimatedBudget: 75000,
    };

    //  Crear una planificación
    const createResponse = await request(app)
  .post("/plannings")
  .send(planningData);

console.log("RESPUESTA DEL POST:", createResponse.body);

expect(createResponse.status).toBe(201);

    const id = createResponse.body.id as number;
    idsCreados.push(id);

    //  Consultar la planificación creada
    const getResponse = await request(app)
      .get(`/plannings/${id}`);

    expect(getResponse.status).toBe(200);
    expect(getResponse.body.id).toBe(id);
    expect(getResponse.body.title).toBe(planningData.title);

    //  Modificar la planificación
    const updatedData = {
      ...planningData,
      title: "Planificación E2E modificada",
      description: "Descripción actualizada durante el test",
      estimatedBudget: 90000,
    };

    const updateResponse = await request(app)
      .put(`/plannings/${id}`)
      .send(updatedData);

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.title).toBe(updatedData.title);
    expect(updateResponse.body.description).toBe(updatedData.description);
    expect(Number(updateResponse.body.estimatedBudget)).toBe(
      updatedData.estimatedBudget
    );

    //  Eliminar la planificación
    const deleteResponse = await request(app)
      .delete(`/plannings/${id}`);

    expect(deleteResponse.status).toBe(204);

    //  Comprobar que ya no existe
    const missingResponse = await request(app)
      .get(`/plannings/${id}`);

    expect(missingResponse.status).toBe(404);
  });
});
