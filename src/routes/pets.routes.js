const express = require("express");
const { success, error } = require("../utils/response");

const router = express.Router();

let pets = [];
let nextId = 1;

const ALLOWED_MOODS = ["happy", "hungry", "sleepy", "angry", "sad"];

function isValidMood(mood) {
  return ALLOWED_MOODS.includes(mood);
}

function isPercent(n) {
  return typeof n === "number" && n >= 0 && n <= 100;
}

/* ------------------------------------------
   POST /pets — 한 마리 생성
------------------------------------------- */
router.post("/", (req, res) => {
  const { species, mood, energy, hunger } = req.body;

  if (!species || typeof species !== "string")
    return error(res, 400, "species는 문자열로 필수 입력입니다.");
  if (!mood || !isValidMood(mood))
    return error(res, 400, `mood는 다음 중 하나여야 합니다: ${ALLOWED_MOODS.join(", ")}`);
  if (!isPercent(energy))
    return error(res, 400, "energy는 0~100 사이 숫자여야 합니다.");
  if (!isPercent(hunger))
    return error(res, 400, "hunger는 0~100 사이 숫자여야 합니다.");

  const newPet = { id: nextId++, species, mood, energy, hunger };
  pets.push(newPet);
  return success(res, newPet, 201);
});

/* ------------------------------------------
   POST /pets/bulk — 여러 마리 생성
------------------------------------------- */
router.post("/bulk", (req, res) => {
  const { pets: newPets } = req.body;

  if (!Array.isArray(newPets))
    return error(res, 400, "pets는 배열이어야 합니다.");

  const created = [];

  for (const p of newPets) {
    const { species, mood, energy, hunger } = p;

    if (!species || typeof species !== "string")
      return error(res, 400, "각 pet의 species가 잘못되었습니다.");
    if (!isValidMood(mood))
      return error(res, 400, `각 pet의 mood는 다음 중 하나여야 합니다: ${ALLOWED_MOODS.join(", ")}`);
    if (!isPercent(energy))
      return error(res, 400, "각 pet의 energy는 0~100 사이 숫자여야 합니다.");
    if (!isPercent(hunger))
      return error(res, 400, "각 pet의 hunger는 0~100 사이 숫자여야 합니다.");

    created.push({ id: nextId++, species, mood, energy, hunger });
  }

  pets.push(...created);
  return success(res, created, 201);
});

/* ------------------------------------------
   GET /pets — 전체 조회
------------------------------------------- */
router.get("/", (req, res) => {
  return success(res, pets);
});

/* ------------------------------------------
   GET /pets/:id — 특정 조회 
------------------------------------------- */
router.get("/:id", (req, res) => {
  try {
    if (req.query.error === "true") {
      throw new Error("강제 서버 에러");
    }

    const id = Number(req.params.id);
    const pet = pets.find((p) => p.id === id);

    if (!pet) return error(res, 404, "해당 ID의 애완동물이 존재하지 않습니다.");
    return success(res, pet);

  } catch (err) {
    console.error(err);
    return error(res, 500, "서버 내부 오류가 발생했습니다.");
  }
});

/* ------------------------------------------
   PUT /pets/:id — 전체 수정
------------------------------------------- */
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { species, mood, energy, hunger } = req.body;

  const pet = pets.find((p) => p.id === id);
  if (!pet) return error(res, 404, "해당 ID의 애완동물이 존재하지 않습니다.");

  if (!species || typeof species !== "string")
    return error(res, 400, "species는 문자열로 필수 입력입니다.");
  if (!isValidMood(mood))
    return error(res, 400, `mood는 ${ALLOWED_MOODS.join(", ")} 중 하나여야 합니다.`);
  if (!isPercent(energy))
    return error(res, 400, "energy는 0~100 사이 숫자여야 합니다.");
  if (!isPercent(hunger))
    return error(res, 400, "hunger는 0~100 사이 숫자여야 합니다.");

  pet.species = species;
  pet.mood = mood;
  pet.energy = energy;
  pet.hunger = hunger;

  return success(res, pet);
});

/* ------------------------------------------
   PUT /pets/:id/status — 부분 수정 
------------------------------------------- */
router.put("/:id/status", (req, res) => {
  if (req.query.error === "true") {
    throw new Error("강제 서버 에러");
  }

  const id = Number(req.params.id);
  const { energy, hunger } = req.body;

  const pet = pets.find((p) => p.id === id);
  if (!pet) return error(res, 404, "해당 ID의 애완동물이 존재하지 않습니다.");

  if (!isPercent(energy))
    return error(res, 400, "energy는 0~100 사이 숫자여야 합니다.");
  if (!isPercent(hunger))
    return error(res, 400, "hunger는 0~100 사이 숫자여야 합니다.");

  pet.energy = energy;
  pet.hunger = hunger;

  return success(res, pet);
});

/* ------------------------------------------
   DELETE /pets/:id — 한 마리 삭제
------------------------------------------- */
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = pets.findIndex((p) => p.id === id);

  if (index === -1)
    return error(res, 404, "해당 ID의 애완동물이 존재하지 않습니다.");

  const deleted = pets.splice(index, 1)[0];
  return success(res, deleted);
});

/* ------------------------------------------
   DELETE /pets — 전체 삭제
------------------------------------------- */
router.delete("/", (req, res) => {
  const deletedCount = pets.length;
  pets = [];
  return success(res, { deletedCount });
});

module.exports = router;
