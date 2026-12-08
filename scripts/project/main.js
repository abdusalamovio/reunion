// Константы
// Слой по имени, а не по индексу: индексы сдвигаются при добавлении слоёв.
const GAME_LAYER = "Игра";
// Ввод
const KEY_LEFT = "KeyA";
const KEY_RIGHT = "KeyD";
const KEY_UP = "KeyW"; // по лестнице вверх
const KEY_DOWN = "KeyS"; // по лестнице вниз
const KEY_JUMP = "Space";
const KEY_DASH = "ShiftLeft";
const KEY_DASH_ALT = "ShiftRight";
const MOUSE_LEFT_BUTTON = 0;
// Камера
const CAMERA_SMOOTHING = 7;
const CAMERA_LOOK_AHEAD = 0.22;
const CAMERA_HEIGHT_BIAS = 0.12;
// Наименьшее увеличение. Этажи второй локации ниже кадра (макет 170–203 px, а
// камера видит 240), их StartLevel увеличивает так, чтобы этаж занял кадр.
const CAMERA_ZOOM = 2;
// Олли
// Кадры крупнее хитбокса, поэтому размер Олли берём отсюда, а не из olly.width/height.
const OLLY_HITBOX_WIDTH = 18;
const OLLY_HITBOX_HEIGHT = 30;
const JUMP_TAKEOFF_SPEED = -330;
const JUMP_RISE_SPEED = -150;
const JUMP_FALL_SPEED = 120;
const ANIM_MOVE_THRESHOLD = 12;
const ATTACK_ANIMATION_TIME = 6 / 16;
const ATTACK2_ANIMATION_TIME = 5 / 14;
const ATTACK3_ANIMATION_TIME = 6 / 14;
const HURT_ANIMATION_TIME = 6 / 12;
const DIE_ANIMATION_TIME = 5 / 8;
const PICKUP_ANIMATION_TIME = 6 / 10;
// Комбо, рывок и здоровье Олли
const COMBO_WINDOW = 0.65;
const DASH_SPEED = 360;
const DASH_DURATION = 0.16;
const DASH_COOLDOWN = 0.70;
const OLLY_BASE_HEALTH = 5;
const PARTS_PER_HEAL = 5;
const COYOTE_TIME = 0.10;
const JUMP_BUFFER_TIME = 0.10;
const JUMP_STRENGTH = 410;
// Удар ключом
const SWING_COOLDOWN = 0.38;
const SWING_WINDUP = 0.14;
const SWING_DURATION = 0.12;
// Зона удара относительно ступней Олли: вперёд, назад, вверх, вниз. Накрывает
// весь рост — раньше она была полоской на уровне груди и низких мышей и
// гусениц задевала краем в 3 px. Wrench — невидимая зона: один прозрачный
// кадр, рамка столкновений — весь кадр, размер задаёт setSize.
const SWING_FRONT = 30;
const SWING_BACK = 4;
const SWING_TOP = 34;
const SWING_BOTTOM = 2;
const SWING_KNOCKBACK = 8;
const MOUSE = {
    speed: 35, dashSpeed: 95, sightX: 110, sightY: 26, attackRange: 21,
    attackTime: 4 / 14, hitTime: 2 / 14, hurtTime: 4 / 12, explodeTime: 6 / 12,
    flying: false,
};
const BIRD = {
    speed: 30, dashSpeed: 85, sightX: 120, sightY: 90, attackRange: 21,
    attackTime: 8 / 14, hitTime: 4 / 14, hurtTime: 4 / 12, explodeTime: 7 / 12,
    flying: true,
};
const CATERPILLAR = {
    speed: 14, dashSpeed: 55, sightX: 70, sightY: 22, attackRange: 22,
    attackTime: 9 / 14, hitTime: 6 / 14, hurtTime: 5 / 12, explodeTime: 8 / 12,
    flying: false,
};
const SPIDER = {
    speed: 32, dashSpeed: 0, sightX: 150, sightY: 36, attackRange: 150,
    attackTime: 8 / 10, hitTime: 4 / 10, hurtTime: 2 / 6, explodeTime: 5 / 12,
    flying: false, shoots: "web",
};
const DRONE = {
    speed: 38, dashSpeed: 72, sightX: 165, sightY: 115, attackRange: 100,
    attackTime: 6 / 8, hitTime: 3.5 / 8, hurtTime: 0.25, explodeTime: 6 / 12,
    flying: true, shoots: "bolt",
};
// Паутина, заряд дрона, мини-печь и босс автоматон-печь
const WEB_SPEED = 165;
const WEB_LIFE = 1.6;
const WEB_SLOW = 0.45;
const WEB_HOLD = 2.2;
const WEB_WIDTH = 39.1;
const WEB_HEIGHT = 15.8;
const DRONE_DESCENT = 24;
const DRONE_FLOOR_CLEARANCE = 22;
const BOLT_SPEED = 185;
const BOLT_LIFE = 2.2;
const BOLT_WIDTH = 18.3;
const BOLT_HEIGHT = 14.7;
const FURNACE_SIGHT_X = 145;
const FURNACE_SIGHT_Y = 65;
const FURNACE_POWER_TIME = 4 / 6;
const FURNACE_SUCK_TIME = 1.6;
const FURNACE_HURT_TIME = 4 / 8;
const FURNACE_EXPLODE_TIME = 4 / 8;
const FURNACE_COOLDOWN = 1.3;
const FURNACE_RANGE = 135;
const FURNACE_PULL = 62; // слабее босса (AUTOMATON_SUCK_PULL)
const SWALLOW_DISTANCE = 18;
const AUTOMATON_IDLE_FPS = 7;
const AUTOMATON_WAKE_DISTANCE = 220;
const AUTOMATON_REST = 1.05;
const AUTOMATON_REST_ENRAGED = 0.6;
const AUTOMATON_FLAME_FRAMES = [0.14, 0.12, 0.12, 0.12, 0.12, 0.14, 0.2];
const AUTOMATON_SUCK_FRAMES = [0.14, 0.14, 0.28, 0.28, 0.28, 0.28, 0.2];
const AUTOMATON_BEAM_FRAMES = [0.14, 0.14, 0.14, 0.14, 0.14, 0.14, 0.14, 0.22];
const AUTOMATON_HURT_FRAMES = [0.1, 0.1, 0.1, 0.14];
const AUTOMATON_DIE_FRAMES = [0.22, 0.22, 0.22, 0.28];
const AUTOMATON_CLOSE_RANGE = 88;
const AUTOMATON_FLAME_REACH = 64;
const AUTOMATON_FLAME_HEIGHT = 48;
const AUTOMATON_BEAM_REACH = 88;
const AUTOMATON_BEAM_HEIGHT = 50;
const AUTOMATON_SUCK_RANGE = 190;
const AUTOMATON_SUCK_PULL = 105;
const AUTOMATON_VORTEX_HIT = 28;
const SCORCH_TIME = 1.1;
const ENEMY_ATTACK_COOLDOWN = 0.9;
const ENEMY_STOP_SHORT = 2; // в погоне встаёт на attackRange − это, тела не касаются
const ENEMY_ATTACK_REACH = 8;
const ENEMY_BODY_HEIGHT = 18;
const BIRD_BOB = 3;
const BIRD_BOB_SPEED = 3;
const BIRD_CLIMB_SPEED = 40;
const BIRD_DIVE_HEIGHT = 6;
const BIRD_LEASH = 60;
// Детали
const PART_DROP_FRAMES = 16;
const PART_REST_FRAME = 16;
const PART_GLEAM_FRAME = 17;
const PART_DROP_FPS = 14;
const PART_PICKUP_FRAME = 11;
const PART_GLEAM_PERIOD = 1.8;
const PART_GLEAM_TIME = 0.15;
const PART_WIDTH = 18.65;
const PART_HEIGHT = 18.46;
// Столкновение с врагом
const CONTACT_COOLDOWN = 0.7;
const CONTACT_PUSH_X = 120;
const CONTACT_PUSH_Y = -170;
const ATTACK_PUSH_X = 170;
const ATTACK_PUSH_Y = -210;
// Босс: заводной медведь
const BOSS_WAKE_FRAMES = [0.16, 0.16, 0.16, 0.4];
const BOSS_WINDUP_FRAMES = [0.1, 0.1, 0.12, 0.18];
const BOSS_CLAW_FRAMES = [0.16, 0.12, 0.1, 0.16, 0.16, 0.24];
const BOSS_THROW_FRAMES = [0.14, 0.12, 0.12, 0.12, 0.12, 0.16, 0.3];
const BOSS_LAND_FRAMES = [0.12, 0.2, 0.3];
const BOSS_HURT_FRAMES = [0.12, 0.2];
const BOSS_DIE_FRAMES = [0.2, 0.2, 0.2, 0.24];
const BOSS_IDLE_FPS = 6;
const BOSS_WAKE_DISTANCE = 110;
// Медведь ходит по опоре, на которой стоит на макете (сцена, полка, пол), но
// не дальше BOSS_ROAM от места старта. Границы считаются на старте уровня —
// босса можно перетаскивать в редакторе куда угодно. BOSS_SNAP — насколько
// ноги могут быть ниже верха опоры (неточно поставили мышкой).
const BOSS_ROAM = 110;
const BOSS_SNAP = 8;
const BOSS_REST = 1.0;
const BOSS_REST_ENRAGED = 0.55;
const BOSS_CLAW_RANGE = 60;
const BOSS_LUNGE_SPEED = 150;
const BOSS_CLAW_REACH = 28;
const BOSS_CLAW_WIDTH = 34;
const BOSS_CLAW_HEIGHT = 36;
const BOSS_CROUCH = 0.25;
const BOSS_JUMP_SPEED = 380;
const BOSS_GRAVITY = 1000;
const BOSS_SHOCK_RADIUS = 75;
const BOSS_PUSH_X = 170;
const BOSS_PUSH_Y = -230;
const BOSS_HIT_OPACITY = 0.55;
const BOSS_FADE_BACK = 1.6;
// Кубики
const CUBE_SPEED = 95;
const CUBE_TURN_RATE = 2.2;
const CUBE_LIFETIME = 4;
const CUBE_FADE = 0.5;
const CUBE_SPAWN_X = 20;
const CUBE_SPAWN_Y = 30;
// Шар из медведя
const CORE_HOVER = 14;
const CORE_BOB = 2;
const CORE_BOB_SPEED = 3;
// Пружины
const SPRING_LAUNCH = 575;
const SPRING_TOLERANCE = 3;
// Лестницы: W — вверх, S — вниз, прыжок — спрыгнуть.
const LADDER_SPEED = 80;
const LADDER_HOP = 190; // подскок на верху, чтобы встать на край опоры
const LADDER_TOP_REACH = 4; // насколько ступни могут быть выше лестницы
// Точка возрождения: там, где Олли стоит на макете при старте уровня.
const FALL_MARGIN = 80;
// Уровни по порядку: у каждого свой макет, имена — как у макетов. Собраны
// детская и старая мастерская; новая мастерская и двор ждут дизайна.
// Новые макеты дописывай сюда.
const LEVELS = [
    "Детская 1", "Детская 2",
    "Старая мастерская 1", "Старая мастерская 2",
    "Двор 1", "Двор 2",
    "Новая мастерская 1", "Новая мастерская 2",
];
// Выход в следующий уровень — стимпанк-портал в конце макета: Олли входит в
// арку, и загружается следующий. Портал разгорается, когда Олли рядом; пока на
// уровне жив босс, заперт и не горит. Нет портала — выход у правого края, как раньше.
const EXIT_MARGIN = 14; // стена — сразу за краем: полхитбокса Олли 9 + запас
const PORTAL_WAKE = 150; // с какого расстояния по X разгорается
const PORTAL_OPENING_TIME = 5 / 12;
const PORTAL_CLOSING_TIME = 4 / 12;
const PORTAL_INNER = 0.17; // проём арки — доля ширины портала от центра в каждую сторону
// Состояние
let runtime;
let olly;
const heldKeys = new Set();
let climbing = false;
let ollyGravity = 0; // тяжесть Olly с макета: на лестнице она выключается
let ollyMaxSpeed = 150;
let webSlowLeft = 0;
let webOverlay = null;
let scorchLeft = 0;
let facing = 1;
let swing = null;
let swingCooldownLeft = 0;
let swingLifeLeft = 0;
let swingWindupLeft = 0;
let comboStep = 1;
let comboResetLeft = 0;
let dashTimeLeft = 0;
let dashCooldownLeft = 0;
let coyoteLeft = 0;
let jumpBufferLeft = 0;
let shakeTimeLeft = 0;
let shakeIntensity = 0;
let upgradeGlowLeft = 0;
// Здоровье Олли и прогресс улучшений (сохраняется между уровнями)
let ollyMaxHealth = OLLY_BASE_HEALTH;
let ollyHealth = OLLY_BASE_HEALTH;
let ollyDyingLeft = 0;
let collectedParts = 0;
let collectedCores = 0;
let wrenchBaseDamage = 1;
let oneShot = null;
const swingHitUids = new Set();
let contactCooldownLeft = 0;
const enemyStates = new Map();
const partStates = new Map();
let boss = null;
let bossPhase = "sleep";
let bossTime = 0;
let bossFacing = -1;
let bossFloorY = 0;
let bossArenaLeft = 0;
let bossArenaRight = 0;
let bossNextAttack = "leap";
let bossRangedToggle = false;
let bossVX = 0;
let bossVY = 0;
let bossAirborne = false;
let bossStruck = false;
let bossMaxHealth = 1;
const cubeStates = new Map();
const webStates = new Map();
const boltStates = new Map();
const furnaceStates = new Map();
let automaton = null;
let automatonPhase = "sleep";
let automatonTime = 0;
let automatonFacing = -1;
let automatonFloorY = 0;
let automatonStruck = false;
let automatonHurtThisRest = false;
let automatonMaxHealth = 1;
let core = null;
let coreBaseY = 0;
// Уровень и арена
let spawnX = 0;
let spawnY = 0;
let leavingLevel = false; // goToLayout вызван, новый макет ещё не начался
let portal = null;
let portalPhase = "Closed";
let portalTimeLeft = 0;
// Запуск
// Точка входа Construct: ждём, пока загрузится макет.
runOnStartup(async (rt) => {
    rt.addEventListener("beforeprojectstart", () => OnBeforeProjectStart(rt));
});
// Подписывается на ввод и кадр (один раз на всю игру) и запускает первый уровень.
function OnBeforeProjectStart(rt) {
    runtime = rt;
    StartLevel();
    // Каждый следующий макет-уровень начинается заново: свой Олли, враги, арена.
    runtime.addEventListener("beforeanylayoutstart", () => StartLevel());
    runtime.addEventListener("keydown", (e) => {
        const wasHeld = heldKeys.has(e.code);
        heldKeys.add(e.code);
        if (!wasHeld) {
            if (e.code === KEY_DASH || e.code === KEY_DASH_ALT)
                TryDash();
            else if (e.code === KEY_JUMP)
                jumpBufferLeft = JUMP_BUFFER_TIME;
        }
    });
    runtime.addEventListener("keyup", (e) => heldKeys.delete(e.code));
    runtime.addEventListener("mousedown", (e) => OnMouseDown(e));
    // Без фокуса keyup не придёт, и клавиша залипнет.
    runtime.addEventListener("suspend", () => heldKeys.clear());
    runtime.addEventListener("tick", () => Tick());
}
// Находит Олли, врагов, босса и ворота арены на текущем макете и сбрасывает
// всё, что осталось от прошлого уровня. Вызывается на старте каждого макета.
function StartLevel() {
    olly = RequireFirstInstance(runtime.objects.Olly, "Olly");
    spawnX = olly.x;
    spawnY = olly.y;
    enemyStates.clear();
    furnaceStates.clear();
    partStates.clear();
    cubeStates.clear();
    webStates.clear();
    boltStates.clear();
    swingHitUids.clear();
    swing = null;
    swingCooldownLeft = swingLifeLeft = swingWindupLeft = 0;
    comboStep = 1;
    comboResetLeft = 0;
    dashTimeLeft = 0;
    dashCooldownLeft = 0;
    coyoteLeft = 0;
    jumpBufferLeft = 0;
    shakeTimeLeft = 0;
    shakeIntensity = 0;
    upgradeGlowLeft = 0;
    ollyHealth = ollyMaxHealth;
    ollyDyingLeft = 0;
    olly.opacity = 1;
    oneShot = null;
    contactCooldownLeft = 0;
    webSlowLeft = 0;
    webOverlay = null;
    scorchLeft = 0;
    facing = 1;
    boss = null;
    bossPhase = "sleep";
    bossTime = 0;
    bossFacing = -1;
    bossNextAttack = "leap";
    bossRangedToggle = false;
    bossVX = bossVY = 0;
    bossAirborne = false;
    bossStruck = false;
    automaton = null;
    automatonPhase = "sleep";
    automatonTime = 0;
    automatonFacing = -1;
    automatonStruck = false;
    automatonHurtThisRest = false;
    core = null;
    leavingLevel = false;
    portal = runtime.objects.Portal.getFirstInstance();
    portalPhase = "Closed";
    portalTimeLeft = 0;
    CollectEnemyStates();
    CollectFurnaces();
    CollectBoss();
    CollectAutomaton();
    CollectLoc34();
    ollyGravity = olly.behaviors.Platform.gravity;
    ollyMaxSpeed = olly.behaviors.Platform.maxSpeed;
    olly.colorRgb = [1, 1, 1];
    climbing = false;
    const viewportHeight = runtime.getViewportSize()[1];
    runtime.layout.scale = Math.max(CAMERA_ZOOM, viewportHeight / runtime.layout.height);
    SnapCameraToOlly();
}
// Первый экземпляр типа; если его нет на макете — ошибка.
function RequireFirstInstance(objectType, name) {
    const instance = objectType.getFirstInstance();
    if (!instance)
        throw new Error(`На макете нет экземпляра «${name}»`);
    return instance;
}
// Запоминает медведя, его пол и полное здоровье.
function CollectBoss() {
    boss = runtime.objects.Boss.getFirstInstance();
    if (!boss)
        return;
    // Опора под ногами: на неё ставим и по ней водим.
    const support = SupportBelow(boss.x, boss.y - BOSS_SNAP);
    bossFloorY = support ? support.y : boss.y;
    boss.y = bossFloorY;
    const half = boss.width / 2;
    const left = support ? support.x + half : -Infinity;
    const right = support ? support.x + support.width - half : Infinity;
    bossArenaLeft = Math.max(left, boss.x - BOSS_ROAM);
    bossArenaRight = Math.min(right, boss.x + BOSS_ROAM);
    if (bossArenaLeft > bossArenaRight)
        bossArenaLeft = bossArenaRight = boss.x;
    bossMaxHealth = boss.instVars.health;
    SetBossFrame("Idle", 0);
}
// Заводит состояние на каждую мышь, птицу и гусеницу с макета.
function CollectEnemyStates() {
    const kinds = [
        [runtime.objects.Mouse, MOUSE],
        [runtime.objects.Bird, BIRD],
        [runtime.objects.Caterpillar, CATERPILLAR],
        [runtime.objects.Spider, SPIDER],
        [runtime.objects.Drone, DRONE],
    ];
    for (const [objectType, kind] of kinds)
        for (const instance of objectType.instances())
            enemyStates.set(instance.uid, {
                instance, kind,
                startX: instance.x, startY: instance.y,
                mode: "patrol", direction: -1,
                timeLeft: 0, cooldownLeft: 0, hitDone: false,
                bobShift: Math.random() * Math.PI * 2,
            });
}
// Кадр
// Каждый кадр: Олли, враги, босс, детали, анимация, камера — в этом порядке.
function Tick() {
    if (leavingLevel)
        return;
    const dt = runtime.dt;
    if (ollyDyingLeft > 0) {
        ollyDyingLeft -= dt;
        UpdateAnimation(dt);
        if (ollyDyingLeft <= 0)
            RespawnOlly();
        return;
    }
    UpdateDash(dt);
    if (dashTimeLeft <= 0)
        UpdateMovement(dt);
    UpdateWebSlow(dt);
    UpdateLadders();
    UpdateSprings();
    UpdateFacing();
    UpdateSwing(dt);
    UpdateEnemies(dt);
    UpdateFurnaces(dt);
    UpdateBoss(dt);
    UpdateAutomaton(dt);
    UpdateLoc34(dt);
    UpdateCubes(dt);
    UpdateWebs(dt);
    UpdateBolts(dt);
    UpdateContactDamage(dt);
    UpdateParts(dt);
    UpdateCore();
    UpdateScorch(dt);
    UpdateAnimation(dt);
    CheckFellOutOfLevel();
    UpdateCamera();
    CheckLevelExit();
}
// Движение Олли
// Передаёт зажатые A/D/пробел в поведение Platform с coyote time и jump buffer.
function UpdateMovement(dt) {
    const platform = olly.behaviors.Platform;
    if (heldKeys.has(KEY_LEFT))
        platform.simulateControl("left");
    if (heldKeys.has(KEY_RIGHT))
        platform.simulateControl("right");
    if (platform.isOnFloor)
        coyoteLeft = COYOTE_TIME;
    else if (coyoteLeft > 0)
        coyoteLeft = Math.max(0, coyoteLeft - dt);
    if (jumpBufferLeft > 0)
        jumpBufferLeft = Math.max(0, jumpBufferLeft - dt);
    if (jumpBufferLeft > 0 && coyoteLeft > 0) {
        jumpBufferLeft = 0;
        coyoteLeft = 0;
        platform.setVector(platform.vectorX, -JUMP_STRENGTH);
    }
    else if (heldKeys.has(KEY_JUMP))
        platform.simulateControl("jump");
}
// Запоминает, куда смотрит Олли, по направлению бега.
function UpdateFacing() {
    const vectorX = olly.behaviors.Platform.vectorX;
    if (vectorX > 1)
        facing = 1;
    else if (vectorX < -1)
        facing = -1;
}
// Лестницы
// W у лестницы — Олли лезет вверх, S — вниз. Пока лезет, тяжести нет.
function UpdateLadders() {
    const platform = olly.behaviors.Platform;
    const up = heldKeys.has(KEY_UP);
    const down = heldKeys.has(KEY_DOWN);
    const ladder = LadderAtOlly();
    if (!ladder) {
        // Долез до верха — подскок, чтобы шагнуть на опору рядом.
        if (climbing)
            StopClimbing(up ? -LADDER_HOP : 0);
        return;
    }
    if (climbing && heldKeys.has(KEY_JUMP)) {
        StopClimbing(-LADDER_HOP);
        return;
    }
    // На полу S не хватается за лестницу: лезть вниз некуда.
    if (!climbing && (up || (down && !platform.isOnFloor)) && !heldKeys.has(KEY_JUMP)) {
        climbing = true;
        platform.gravity = 0;
    }
    if (!climbing)
        return;
    const direction = (down ? 1 : 0) - (up ? 1 : 0);
    // Спустился на пол — дальше идёт пешком.
    if (direction > 0 && platform.isOnFloor) {
        StopClimbing(0);
        return;
    }
    platform.setVector(platform.vectorX, direction * LADDER_SPEED);
}
// Отпускает лестницу: тяжесть возвращается, вертикальная скорость — vectorY.
function StopClimbing(vectorY) {
    const platform = olly.behaviors.Platform;
    climbing = false;
    platform.gravity = ollyGravity;
    platform.setVector(platform.vectorX, vectorY);
}
// Лестница, у которой стоит Олли. Опора лестницы — центр.
function LadderAtOlly() {
    for (const ladder of runtime.objects.Ladder.instances()) {
        const top = ladder.y - ladder.height / 2 - LADDER_TOP_REACH;
        const bottom = ladder.y + ladder.height / 2 + OLLY_HITBOX_HEIGHT / 2;
        if (Math.abs(olly.x - ladder.x) <= ladder.width / 2 && olly.y >= top && olly.y <= bottom)
            return ladder;
    }
    return null;
}
// Пружины
// Олли стоит на пружине — подбрасывает его вверх.
function UpdateSprings() {
    const platform = olly.behaviors.Platform;
    if (!platform.isOnFloor)
        return;
    const ollyHalfWidth = OLLY_HITBOX_WIDTH / 2;
    for (const spring of runtime.objects.Spring.instances()) {
        const top = spring.y - spring.height;
        const onTop = Math.abs(olly.y - top) <= SPRING_TOLERANCE;
        const above = Math.abs(olly.x - spring.x) < spring.width / 2 + ollyHalfWidth;
        if (onTop && above) {
            platform.setVector(platform.vectorX, -SPRING_LAUNCH);
            return;
        }
    }
}
// Удар ключом
// ЛКМ — удар ключом.
function OnMouseDown(e) {
    if (e.button === MOUSE_LEFT_BUTTON)
        TrySwing();
}
// Рывок с неуязвимостью (Shift).
function TryDash() {
    if (ollyDyingLeft > 0 || dashCooldownLeft > 0 || dashTimeLeft > 0)
        return;
    if (climbing)
        StopClimbing(0);
    dashTimeLeft = DASH_DURATION;
    dashCooldownLeft = DASH_COOLDOWN;
    olly.behaviors.Platform.gravity = 0;
    olly.behaviors.Platform.setVector(facing * DASH_SPEED, 0);
    olly.opacity = 0.65;
}
function UpdateDash(dt) {
    if (dashCooldownLeft > 0)
        dashCooldownLeft = Math.max(0, dashCooldownLeft - dt);
    if (dashTimeLeft <= 0)
        return;
    dashTimeLeft -= dt;
    olly.behaviors.Platform.setVector(facing * DASH_SPEED, 0);
    if (dashTimeLeft <= 0) {
        olly.behaviors.Platform.gravity = ollyGravity;
        olly.behaviors.Platform.setVector(facing * ollyMaxSpeed * 0.5, 0);
        olly.opacity = 1;
    }
}
function RespawnOlly() {
    ollyHealth = ollyMaxHealth;
    ollyDyingLeft = 0;
    contactCooldownLeft = 1.0;
    webSlowLeft = 0;
    scorchLeft = 0;
    olly.opacity = 1;
    olly.colorRgb = [1, 1, 1];
    olly.behaviors.Platform.maxSpeed = ollyMaxSpeed;
    olly.x = spawnX;
    olly.y = spawnY;
    StopClimbing(0);
    olly.behaviors.Platform.setVector(0, 0);
    oneShot = null;
    SnapCameraToOlly();
}
// Начинает удар в 3-ударном комбо (Attack1 → Attack2 → Attack3).
function TrySwing() {
    if (ollyDyingLeft > 0 || swingCooldownLeft > 0)
        return;
    const step = comboResetLeft > 0 ? comboStep : 1;
    comboStep = step === 1 ? 2 : step === 2 ? 3 : 1;
    comboResetLeft = COMBO_WINDOW;
    swingCooldownLeft = step === 3 ? SWING_COOLDOWN * 1.15 : SWING_COOLDOWN * 0.85;
    swingWindupLeft = SWING_WINDUP;
    const anim = step === 1 ? "Attack1" : step === 2 ? "Attack2" : "Attack3";
    const dur = step === 1 ? ATTACK_ANIMATION_TIME : step === 2 ? ATTACK2_ANIMATION_TIME : ATTACK3_ANIMATION_TIME;
    PlayOneShot(anim, dur);
}
// Создаёт невидимую зону попадания ключа.
function SpawnSwing() {
    swingLifeLeft = SWING_DURATION;
    swingHitUids.clear();
    swing = runtime.objects.Wrench.createInstance(GAME_LAYER, olly.x, olly.y);
    swing.setSize(SWING_FRONT + SWING_BACK, SWING_TOP + SWING_BOTTOM);
    swing.isVisible = false;
    AimSwing();
}
// Держит зону удара перед Олли.
function AimSwing() {
    if (!swing)
        return;
    swing.x = olly.x + facing * (SWING_FRONT - SWING_BACK) / 2;
    swing.y = olly.y - (SWING_TOP - SWING_BOTTOM) / 2;
}
// Ведёт удар: замах, зона попадания, её исчезновение.
function UpdateSwing(dt) {
    if (swingCooldownLeft > 0)
        swingCooldownLeft -= dt;
    if (comboResetLeft > 0)
        comboResetLeft = Math.max(0, comboResetLeft - dt);
    if (swingWindupLeft > 0) {
        swingWindupLeft -= dt;
        if (swingWindupLeft <= 0)
            SpawnSwing();
    }
    const current = swing;
    if (!current)
        return;
    AimSwing();
    DamageEnemiesInSwing();
    DamageFurnacesInSwing();
    DamageBossInSwing();
    DamageAutomatonInSwing();
    DamageLoc34InSwing();
    swingLifeLeft -= dt;
    if (swingLifeLeft <= 0) {
        current.destroy();
        swing = null;
    }
}
// Бьёт врагов в зоне удара — каждого не больше раза за замах.
function DamageEnemiesInSwing() {
    if (!swing)
        return;
    for (const state of enemyStates.values()) {
        const enemy = state.instance;
        if (state.mode === "dying" || swingHitUids.has(enemy.uid) || !swing.testOverlap(enemy))
            continue;
        swingHitUids.add(enemy.uid);
        enemy.instVars.health -= CurrentSwingDamage();
        if (enemy.instVars.health > 0)
            HurtEnemy(state);
        else
            KillEnemy(state);
    }
}
// Враг получил ключом, но жив: отлетает и на миг замирает.
function HurtEnemy(state) {
    const [left, right] = EnemyBounds(state);
    const enemy = state.instance;
    enemy.x = Clamp(enemy.x + facing * SWING_KNOCKBACK, left, right);
    state.mode = "hurt";
    state.timeLeft = state.kind.hurtTime;
    state.direction = facing > 0 ? -1 : 1;
    if (state.kind.shoots === "bolt")
        enemy.opacity = 0.45;
    SetEnemyAnimation(state, "beginning");
}
// Враг разбит: взрыв и выпавшая деталь.
function KillEnemy(state) {
    const enemy = state.instance;
    state.mode = "dying";
    state.timeLeft = state.kind.explodeTime;
    enemy.opacity = 1;
    enemy.isCollisionEnabled = false;
    enemy.setAnimation("Explode", "beginning");
    DropPart(enemy.x, state.kind.flying ? FloorBelow(enemy.x, enemy.y) : enemy.y);
}
// Детали
// Создаёт гайку или болт на полу.
function DropPart(x, y) {
    const part = runtime.objects.Part.createInstance(GAME_LAYER, x, y);
    part.setSize(PART_WIDTH, PART_HEIGHT);
    part.setAnimation(Math.random() < 0.5 ? "Nut" : "Bolt");
    part.animationFrame = 0;
    part.moveAdjacentToInstance(olly, false);
    partStates.set(part.uid, { age: 0, gleamShift: Math.random() * PART_GLEAM_PERIOD });
}
// Анимация подбора — только если Олли стоит.
function PlayPickup() {
    const platform = olly.behaviors.Platform;
    if (platform.isOnFloor && Math.abs(platform.vectorX) <= ANIM_MOVE_THRESHOLD)
        PlayOneShot("Pickup", PICKUP_ANIMATION_TIME);
}
// Анимирует падение и блеск деталей, Олли подбирает их касанием.
function UpdateParts(dt) {
    for (const part of runtime.objects.Part.getAllInstances()) {
        const state = partStates.get(part.uid);
        if (!state)
            continue;
        state.age += dt;
        const dropFrame = Math.floor(state.age * PART_DROP_FPS);
        let frame = dropFrame;
        if (dropFrame >= PART_DROP_FRAMES) {
            const phase = (state.age + state.gleamShift) % PART_GLEAM_PERIOD;
            frame = phase < PART_GLEAM_TIME ? PART_GLEAM_FRAME : PART_REST_FRAME;
        }
        if (part.animationFrame !== frame)
            part.animationFrame = frame;
        if (dropFrame >= PART_PICKUP_FRAME && part.testOverlap(olly)) {
            partStates.delete(part.uid);
            part.destroy();
            OnCollectPart();
            PlayPickup();
        }
    }
}
// Враги
// У каждого врага режим: patrol → dash (погоня) → attack, после ключа — hurt,
// при гибели — dying (взрыв).
// Ведёт каждого врага по его режиму и удаляет взорвавшихся.
function UpdateEnemies(dt) {
    for (const state of enemyStates.values()) {
        state.cooldownLeft = Math.max(0, state.cooldownLeft - dt);
        switch (state.mode) {
            case "patrol":
                PatrolEnemy(state, dt);
                break;
            case "dash":
                DashEnemy(state, dt);
                break;
            case "attack":
                AttackWithEnemy(state, dt);
                break;
            case "hurt":
                state.timeLeft -= dt;
                if (state.timeLeft <= 0) {
                    state.instance.opacity = 1;
                    state.mode = "dash";
                }
                break;
            case "dying":
                state.timeLeft -= dt;
                if (state.timeLeft <= 0) {
                    enemyStates.delete(state.instance.uid);
                    state.instance.destroy();
                }
                continue;
        }
        SetEnemyAnimation(state, "current-frame");
    }
}
// Ходит туда-сюда у стартовой точки, птица покачивается; заметил Олли — в погоню.
function PatrolEnemy(state, dt) {
    const enemy = state.instance;
    const range = enemy.instVars.patrolRange;
    enemy.x += state.direction * state.kind.speed * dt;
    const offset = enemy.x - state.startX;
    if (offset > range)
        state.direction = -1;
    else if (offset < -range)
        state.direction = 1;
    if (state.kind.flying) {
        const bob = Math.sin(runtime.gameTime * BIRD_BOB_SPEED + state.bobShift) * BIRD_BOB;
        FlyEnemyToward(state, state.startY + bob, BIRD_CLIMB_SPEED, dt);
    }
    if (SeesOlly(state))
        state.mode = "dash";
}
// Бежит к Олли; подбежал — атакует, потерял из виду — патруль.
function DashEnemy(state, dt) {
    const enemy = state.instance;
    const kind = state.kind;
    if (!SeesOlly(state)) {
        state.mode = "patrol";
        return;
    }
    const dx = olly.x - enemy.x;
    state.direction = dx >= 0 ? 1 : -1;
    // Паук в погоне стоит на месте (Idle) и ждёт перезарядки выстрела паутиной.
    if (kind.shoots === "web") {
        if (state.cooldownLeft <= 0)
            StartEnemyAttack(state);
        return;
    }
    // Дрон снижается на уровень Олли (не уходя в пол) и держит дистанцию выстрела.
    if (kind.shoots === "bolt") {
        const floorY = FloorBelow(enemy.x, enemy.y - 10);
        const wantY = Math.min(state.startY + DRONE_DESCENT, olly.y - OLLY_HITBOX_HEIGHT / 2);
        FlyEnemyToward(state, Math.min(wantY, floorY - DRONE_FLOOR_CLEARANCE), kind.dashSpeed, dt);
        if (Math.abs(dx) <= kind.attackRange && state.cooldownLeft <= 0) {
            StartEnemyAttack(state);
            return;
        }
        const [left, right] = EnemyBounds(state);
        const step = Math.min(kind.dashSpeed * dt, Math.max(0, Math.abs(dx) - (kind.attackRange - 8)));
        enemy.x = Clamp(enemy.x + state.direction * step, left, right);
        return;
    }
    if (kind.flying)
        FlyEnemyToward(state, olly.y - BIRD_DIVE_HEIGHT, kind.dashSpeed, dt);
    const closeEnough = Math.abs(dx) <= kind.attackRange;
    const level = !kind.flying || Math.abs(olly.y - BIRD_DIVE_HEIGHT - enemy.y) < ENEMY_BODY_HEIGHT / 2;
    if (closeEnough && level && state.cooldownLeft <= 0) {
        StartEnemyAttack(state);
        return;
    }
    const [left, right] = EnemyBounds(state);
    // Останавливается на расстоянии удара, не влезая в Олли: раньше подбегал
    // вплотную, и касание ранило раньше, чем начиналась атака.
    const step = Math.min(kind.dashSpeed * dt, Math.max(0, Math.abs(dx) - (kind.attackRange - ENEMY_STOP_SHORT)));
    enemy.x = Clamp(enemy.x + state.direction * step, left, right);
}
// Начинает атаку в сторону Олли.
function StartEnemyAttack(state) {
    state.mode = "attack";
    state.timeLeft = state.kind.attackTime;
    state.hitDone = false;
    state.direction = olly.x >= state.instance.x ? 1 : -1;
    SetEnemyAnimation(state, "beginning");
}
// Наносит удар в нужный момент анимации, если Олли ещё рядом.
function AttackWithEnemy(state, dt) {
    const enemy = state.instance;
    const kind = state.kind;
    state.timeLeft -= dt;
    if (!state.hitDone && kind.attackTime - state.timeLeft >= kind.hitTime) {
        state.hitDone = true;
        if (kind.shoots === "web") {
            ShootWeb(enemy.x + state.direction * 14, enemy.y - 10, state.direction);
        }
        else if (kind.shoots === "bolt") {
            ShootDroneBolt(enemy.x + state.direction * 16, enemy.y + 4);
        }
        else {
            const dx = olly.x - enemy.x;
            const dy = olly.y - enemy.y;
            const inFront = dx * state.direction >= -OLLY_HITBOX_WIDTH / 2;
            const inReach = Math.abs(dx) <= kind.attackRange + ENEMY_ATTACK_REACH;
            const sameLevel = dy > -ENEMY_BODY_HEIGHT && dy < OLLY_HITBOX_HEIGHT;
            if (inFront && inReach && sameLevel)
                HurtOlly(enemy.x, ATTACK_PUSH_X, ATTACK_PUSH_Y);
        }
    }
    if (state.timeLeft <= 0) {
        state.cooldownLeft = ENEMY_ATTACK_COOLDOWN;
        state.mode = "dash";
    }
}
// Видит ли враг Олли: по расстоянию и в пределах своего участка.
function SeesOlly(state) {
    const enemy = state.instance;
    const kind = state.kind;
    const dx = olly.x - enemy.x;
    const dy = olly.y - enemy.y;
    if (Math.abs(dx) > kind.sightX)
        return false;
    const [left, right] = EnemyBounds(state);
    if (olly.x < left - kind.attackRange || olly.x > right + kind.attackRange)
        return false;
    if (kind.flying)
        return dy > -kind.sightY / 3 && dy < kind.sightY;
    return Math.abs(dy) < kind.sightY;
}
// Границы участка врага по X; птице добавлен поводок.
function EnemyBounds(state) {
    const reach = state.instance.instVars.patrolRange + (state.kind.flying ? BIRD_LEASH : 0);
    return [state.startX - reach, state.startX + reach];
}
// Сдвигает птицу по вертикали к нужной высоте.
function FlyEnemyToward(state, targetY, speed, dt) {
    const enemy = state.instance;
    const step = speed * dt;
    enemy.y += Clamp(targetY - enemy.y, -step, step);
}
// Ставит анимацию по режиму и направлению врага.
function SetEnemyAnimation(state, from) {
    const shoots = state.kind.shoots;
    const action = state.mode === "patrol" ? "Run"
        : state.mode === "dash" ? (shoots === "web" ? "Idle" : shoots === "bolt" ? "Run" : "Dash")
            : state.mode === "attack" ? "Attack"
                : shoots === "bolt" ? "Run" : "Hurt";
    const name = action + (state.direction > 0 ? "R" : "L");
    const enemy = state.instance;
    if (from === "beginning")
        enemy.setAnimation(name, "beginning");
    else if (enemy.animationName !== name) {
        const sameAction = enemy.animationName.slice(0, -1) === action;
        enemy.setAnimation(name, sameAction ? "current-frame" : "beginning");
    }
}
// Верх ближайшей опоры под точкой.
function FloorBelow(x, y) {
    const support = SupportBelow(x, y);
    return support ? support.y : runtime.layout.height;
}
// Ближайшая опора под точкой: её верх не выше y. Ищет по полу (Ground, Shelf)
// и по платформам и тумбам макетов.
function SupportBelow(x, y) {
    const objects = runtime.objects;
    // Доля кадра над верхней гранью рамки столкновений: у первых платформ над
    // картинкой прозрачный запас, у остальных рамка — весь кадр.
    const supports = [
        [objects.NurseryPlatformM, 0.25], [objects.NurseryPlatformS, 0.32],
        [objects.NurseryPlatformL, 0.25], [objects.WorkshopPlatformM, 0], [objects.WorkshopPlatformL, 0],
        [objects.WorkshopPlatformGear, 0], [objects.WorkshopPlatformS, 0],
        [objects.NurseryPedestal, 0.07], [objects.WorkshopPedestal, 0], [objects.WorkshopBracket, 0],
        [objects.NurseryColumn, 0.05], [objects.WorkshopColumn, 0],
        [objects.YardPlatformS, 0], [objects.YardPlatformM, 0], [objects.YardPlatformL, 0],
        [objects.YardPedestal, 0], [objects.YardColumn, 0],
        [objects.NewWorkshopPlatformS, 0], [objects.NewWorkshopPlatformM, 0],
        [objects.NewWorkshopPlatformL, 0], [objects.NewWorkshopPedestal, 0],
        [objects.NewWorkshopColumn, 0],
    ];
    let best = null;
    const consider = (left, top, width) => {
        if (x >= left && x <= left + width && top >= y && (!best || top < best.y))
            best = { x: left, y: top, width };
    };
    // У Ground и Shelf точка привязки — левый верхний угол, у остальных — центр.
    for (const objectType of [objects.Ground, objects.Shelf])
        for (const support of objectType.instances())
            consider(support.x, support.y, support.width);
    for (const [objectType, topShare] of supports)
        for (const support of objectType.instances())
            consider(support.x - support.width / 2, support.y + support.height * (topShare - 0.5), support.width);
    return best;
}
// Касание врага ранит Олли.
function UpdateContactDamage(dt) {
    if (contactCooldownLeft > 0) {
        contactCooldownLeft -= dt;
        return;
    }
    for (const state of enemyStates.values()) {
        if (state.mode !== "dying" && state.instance.testOverlap(olly)) {
            HurtOlly(state.instance.x);
            return;
        }
    }
}
// Урон Олли от любого источника: отброс, анимация, короткая неуязвимость.
function HurtOlly(fromX, pushX = CONTACT_PUSH_X, pushY = CONTACT_PUSH_Y, damage = 1) {
    if (contactCooldownLeft > 0 || dashTimeLeft > 0 || ollyDyingLeft > 0)
        return;
    contactCooldownLeft = CONTACT_COOLDOWN;
    ollyHealth = Math.max(0, ollyHealth - damage);
    if (damage >= 2)
        scorchLeft = SCORCH_TIME;
    const away = Math.sign(olly.x - fromX) || 1;
    TriggerShake(damage >= 2 ? 4.5 : 3.0, 0.14);
    if (ollyHealth <= 0) {
        ollyDyingLeft = DIE_ANIMATION_TIME;
        olly.behaviors.Platform.setVector(0, 0);
        PlayOneShot("Die", DIE_ANIMATION_TIME);
        return;
    }
    olly.behaviors.Platform.setVector(away * pushX, pushY);
    PlayOneShot("Hurt", HURT_ANIMATION_TIME);
}
// Босс: заводной медведь
// Спит, пока Олли не подойдёт. Потом по кругу: отдых → замах → атака.
// Олли рядом — когти, иначе по очереди прыжок с волной и бросок кубиков.
// Ведёт медведя по фазам, держит в арене, ранит Олли касанием.
function UpdateBoss(dt) {
    if (!boss)
        return;
    bossTime += dt;
    if (boss.opacity < 1)
        boss.opacity = Math.min(1, boss.opacity + dt * BOSS_FADE_BACK);
    switch (bossPhase) {
        case "sleep":
            UpdateBossSleep();
            break;
        case "wake":
            UpdateBossTimed("Windup", BOSS_WAKE_FRAMES, "rest");
            break;
        case "rest":
            UpdateBossRest();
            break;
        case "windup":
            UpdateBossTimed("Windup", BOSS_WINDUP_FRAMES, bossNextAttack);
            break;
        case "claw":
            UpdateBossClaw(dt);
            break;
        case "leap":
            UpdateBossLeap(dt);
            break;
        case "throw":
            UpdateBossThrow();
            break;
        case "hurt":
            UpdateBossTimed("Hurt", BOSS_HURT_FRAMES, "rest");
            break;
        case "dead":
            UpdateBossDead();
            break;
    }
    boss.x = Clamp(boss.x, bossArenaLeft, bossArenaRight);
    // Тело ранит только в атаке: на отдыхе и замахе к медведю можно подойти
    // и бить. Раньше касание отбрасывало Олли всегда, а ключ доставал лишь из
    // полоски в 14 px между «далеко» и «коснулся».
    if (bossPhase === "claw" || bossPhase === "leap")
        UpdateBossContact();
}
// Переключает фазу медведя и сбрасывает её таймер.
function SetBossPhase(phase) {
    bossPhase = phase;
    bossTime = 0;
    bossStruck = false;
}
// Ставит анимацию и кадр медведя с учётом взгляда.
function SetBossFrame(name, frame) {
    if (!boss)
        return;
    const animation = bossFacing > 0 ? name : name + "L";
    if (boss.animationName !== animation)
        boss.setAnimation(animation, "beginning");
    if (boss.animationFrame !== frame)
        boss.animationFrame = frame;
}
// Номер кадра по времени фазы; -1 — фаза кончилась.
function FrameAt(durations, time) {
    let end = 0;
    for (let i = 0; i < durations.length; i++) {
        end += durations[i];
        if (time < end)
            return i;
    }
    return -1;
}
// Проигрывает кадры фазы и переходит к следующей.
function UpdateBossTimed(name, durations, next) {
    const frame = FrameAt(durations, bossTime);
    if (frame < 0) {
        SetBossPhase(next);
        return;
    }
    SetBossFrame(name, frame);
}
// Поворачивает медведя к Олли.
function FaceOlly() {
    if (boss)
        bossFacing = olly.x >= boss.x ? 1 : -1;
}
// Здоровья меньше половины — медведь злее.
function IsBossEnraged() {
    return boss !== null && boss.instVars.health * 2 <= bossMaxHealth;
}
// Спит, пока Олли не подойдёт к арене.
function UpdateBossSleep() {
    if (!boss)
        return;
    SetBossFrame("Idle", Math.floor(bossTime * BOSS_IDLE_FPS) % 6);
    if (olly.x > bossArenaLeft - BOSS_WAKE_DISTANCE && olly.x < bossArenaRight + BOSS_WAKE_DISTANCE) {
        FaceOlly();
        SetBossPhase("wake");
    }
}
// Отдыхает лицом к Олли и выбирает следующую атаку.
function UpdateBossRest() {
    if (!boss)
        return;
    FaceOlly();
    SetBossFrame("Idle", Math.floor(bossTime * BOSS_IDLE_FPS) % 6);
    if (bossTime < (IsBossEnraged() ? BOSS_REST_ENRAGED : BOSS_REST))
        return;
    if (Math.abs(olly.x - boss.x) < BOSS_CLAW_RANGE)
        bossNextAttack = "claw";
    else {
        bossRangedToggle = !bossRangedToggle;
        bossNextAttack = bossRangedToggle ? "leap" : "throw";
    }
    SetBossPhase("windup");
}
// Удар когтями: выпад и зона урона перед лапами.
function UpdateBossClaw(dt) {
    if (!boss)
        return;
    const frame = FrameAt(BOSS_CLAW_FRAMES, bossTime);
    if (frame < 0) {
        SetBossPhase("rest");
        return;
    }
    SetBossFrame("Attack1", frame);
    if (frame >= 1 && frame <= 3)
        boss.x += bossFacing * BOSS_LUNGE_SPEED * dt;
    if (frame >= 3 && frame <= 4 && !bossStruck) {
        const cx = boss.x + bossFacing * BOSS_CLAW_REACH;
        const top = boss.y - BOSS_CLAW_HEIGHT;
        if (OllyInBox(cx - BOSS_CLAW_WIDTH / 2, top, cx + BOSS_CLAW_WIDTH / 2, boss.y)) {
            bossStruck = true;
            HurtOlly(boss.x, BOSS_PUSH_X, BOSS_PUSH_Y);
        }
    }
}
// Прыжок к Олли: присед, полёт, приземление с ударной волной.
function UpdateBossLeap(dt) {
    if (!boss)
        return;
    if (!bossAirborne && !bossStruck) {
        SetBossFrame("Attack2", 0);
        if (bossTime < BOSS_CROUCH)
            return;
        const target = Clamp(olly.x, bossArenaLeft, bossArenaRight);
        const airTime = 2 * BOSS_JUMP_SPEED / BOSS_GRAVITY;
        bossVX = (target - boss.x) / airTime;
        bossVY = -BOSS_JUMP_SPEED;
        bossAirborne = true;
        bossFacing = bossVX >= 0 ? 1 : -1;
    }
    if (bossAirborne) {
        bossVY += BOSS_GRAVITY * dt;
        boss.x += bossVX * dt;
        boss.y += bossVY * dt;
        SetBossFrame("Attack2", bossVY < 0 ? 1 : 2);
        if (boss.y < bossFloorY)
            return;
        boss.y = bossFloorY;
        bossAirborne = false;
        bossVX = 0;
        bossStruck = true;
        bossTime = 0;
        const platform = olly.behaviors.Platform;
        if (platform.isOnFloor && Math.abs(olly.y - bossFloorY) < 4
            && Math.abs(olly.x - boss.x) < BOSS_SHOCK_RADIUS)
            HurtOlly(boss.x, BOSS_PUSH_X, BOSS_PUSH_Y);
    }
    const frame = FrameAt(BOSS_LAND_FRAMES, bossTime);
    if (frame < 0) {
        SetBossPhase("rest");
        return;
    }
    SetBossFrame("Attack2", 3 + frame);
}
// Бросок кубиков, в ярости — двух.
function UpdateBossThrow() {
    if (!boss)
        return;
    const frame = FrameAt(BOSS_THROW_FRAMES, bossTime);
    if (frame < 0) {
        SetBossPhase("rest");
        return;
    }
    SetBossFrame("Attack3", frame);
    if (frame === 5 && !bossStruck) {
        bossStruck = true;
        ThrowCube(-0.9);
        if (IsBossEnraged())
            ThrowCube(-0.35);
    }
}
// Создаёт самонаводящийся кубик.
function ThrowCube(lift) {
    if (!boss)
        return;
    const cube = runtime.objects.Cube.createInstance(GAME_LAYER, boss.x + bossFacing * CUBE_SPAWN_X, boss.y - CUBE_SPAWN_Y);
    const angle = bossFacing > 0 ? lift : Math.PI - lift;
    cubeStates.set(cube.uid, {
        vx: Math.cos(angle) * CUBE_SPEED,
        vy: Math.sin(angle) * CUBE_SPEED,
        life: CUBE_LIFETIME,
    });
}
// Анимация гибели, затем выпадает шар.
function UpdateBossDead() {
    if (!boss)
        return;
    const frame = FrameAt(BOSS_DIE_FRAMES, bossTime);
    SetBossFrame("Die", frame < 0 ? BOSS_DIE_FRAMES.length : frame);
    if (frame < 0 && !bossStruck) {
        bossStruck = true;
        DropCore();
    }
}
// Создаёт шар над полом на месте медведя.
function DropCore() {
    if (!boss)
        return;
    coreBaseY = bossFloorY - CORE_HOVER;
    core = runtime.objects.Core.createInstance(GAME_LAYER, boss.x - bossFacing * 10, coreBaseY);
}
// Ключ попал по медведю: минус здоровье и вспышка; во время отдыха — анимация урона.
function DamageBossInSwing() {
    if (!boss || !swing || bossPhase === "sleep" || bossPhase === "dead")
        return;
    if (swingHitUids.has(boss.uid) || !swing.testOverlap(boss))
        return;
    swingHitUids.add(boss.uid);
    boss.instVars.health -= CurrentSwingDamage();
    boss.opacity = BOSS_HIT_OPACITY;
    if (boss.instVars.health <= 0) {
        KillBoss();
        return;
    }
    if (bossPhase === "rest")
        SetBossPhase("hurt");
}
// Медведь побеждён: ставим на пол, убираем кубики.
function KillBoss() {
    if (!boss)
        return;
    boss.opacity = 1;
    boss.y = bossFloorY;
    bossAirborne = false;
    bossVX = bossVY = 0;
    SetBossPhase("dead");
    for (const cube of runtime.objects.Cube.getAllInstances())
        cube.destroy();
    cubeStates.clear();
}
// Касание медведя ранит Олли.
function UpdateBossContact() {
    if (boss && boss.testOverlap(olly))
        HurtOlly(boss.x, BOSS_PUSH_X, BOSS_PUSH_Y);
}
// Задевает ли хитбокс Олли прямоугольник.
function OllyInBox(left, top, right, bottom) {
    const half = OLLY_HITBOX_WIDTH / 2;
    return olly.x + half > left && olly.x - half < right
        && olly.y > top && olly.y - OLLY_HITBOX_HEIGHT < bottom;
}
// Кубики летят к Олли и пропадают от ключа, Олли, пола или времени.
function UpdateCubes(dt) {
    for (const cube of runtime.objects.Cube.getAllInstances()) {
        const state = cubeStates.get(cube.uid);
        if (!state)
            continue;
        const want = Math.atan2(olly.y - OLLY_HITBOX_HEIGHT / 2 - cube.y, olly.x - cube.x);
        const have = Math.atan2(state.vy, state.vx);
        let turn = want - have;
        turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        const step = Clamp(turn, -CUBE_TURN_RATE * dt, CUBE_TURN_RATE * dt);
        state.vx = Math.cos(have + step) * CUBE_SPEED;
        state.vy = Math.sin(have + step) * CUBE_SPEED;
        cube.x += state.vx * dt;
        cube.y += state.vy * dt;
        state.life -= dt;
        cube.opacity = Clamp(state.life / CUBE_FADE, 0, 1);
        let gone = state.life <= 0;
        if (!gone && swing && swing.testOverlap(cube))
            gone = true;
        else if (!gone && cube.testOverlap(olly)) {
            HurtOlly(cube.x);
            gone = true;
        }
        else if (!gone && runtime.collisions.testOverlapAny(cube, runtime.objects.Ground.instances()))
            gone = true;
        if (gone) {
            cubeStates.delete(cube.uid);
            cube.destroy();
        }
    }
}
// Шар покачивается, Олли подбирает его касанием.
function UpdateCore() {
    const current = core;
    if (!current)
        return;
    current.y = coreBaseY + Math.sin(runtime.gameTime * CORE_BOB_SPEED) * CORE_BOB;
    if (!current.testOverlap(olly))
        return;
    current.destroy();
    core = null;
    OnCollectCore();
    PlayPickup();
}
// Анимация Олли
// Запускает разовую анимацию Олли: удар, урон, подбор.
function PlayOneShot(name, duration) {
    oneShot = { name, timeLeft: duration, restart: true };
}
// Выбирает анимацию Олли: разовая, прыжок, бег или стойка.
function UpdateAnimation(dt) {
    const platform = olly.behaviors.Platform;
    let name;
    let frame = -1;
    if (oneShot && !oneShot.restart) {
        oneShot.timeLeft -= dt;
        if (oneShot.timeLeft <= 0)
            oneShot = null;
    }
    if (oneShot)
        name = oneShot.name;
    else if (climbing)
        name = Math.abs(platform.vectorY) > 1 ? "Walk" : "Idle";
    else if (!platform.isOnFloor) {
        name = "Jump";
        frame = JumpFrame(platform.vectorY);
    }
    else if (Math.abs(platform.vectorX) > ANIM_MOVE_THRESHOLD)
        name = webSlowLeft > 0 ? "Walk" : "Run";
    else
        name = "Idle";
    const animation = facing > 0 ? name : name + "L";
    const restart = oneShot !== null && oneShot.restart;
    if (oneShot)
        oneShot.restart = false;
    if (restart)
        olly.setAnimation(animation, "beginning");
    else if (olly.animationName !== animation) {
        const sameAction = olly.animationName.replace(/L$/, "") === name;
        olly.setAnimation(animation, sameAction ? "current-frame" : "beginning");
    }
    if (frame >= 0)
        olly.animationFrame = frame;
}
// Кадр прыжка по вертикальной скорости.
function JumpFrame(vectorY) {
    if (vectorY < JUMP_TAKEOFF_SPEED)
        return 1;
    if (vectorY < JUMP_RISE_SPEED)
        return 2;
    if (vectorY < JUMP_FALL_SPEED)
        return 3;
    return 4;
}
// Камера
// Плавно ведёт камеру за Олли (с микротряской при сильных ударах).
function UpdateCamera() {
    const [targetX, targetY] = GetCameraTarget();
    const layout = runtime.layout;
    const t = 1 - Math.exp(-CAMERA_SMOOTHING * runtime.dt);
    let sx = layout.scrollX + (targetX - layout.scrollX) * t;
    let sy = layout.scrollY + (targetY - layout.scrollY) * t;
    if (shakeTimeLeft > 0) {
        shakeTimeLeft = Math.max(0, shakeTimeLeft - runtime.dt);
        const mag = shakeIntensity * (shakeTimeLeft > 0 ? 1 : 0);
        sx += (Math.random() * 2 - 1) * mag;
        sy += (Math.random() * 2 - 1) * mag;
    }
    layout.scrollTo(sx, sy);
}
function TriggerShake(intensity, duration) {
    shakeIntensity = Math.max(shakeIntensity, intensity);
    shakeTimeLeft = Math.max(shakeTimeLeft, duration);
}
// Мгновенно ставит камеру на Олли.
function SnapCameraToOlly() {
    const [x, y] = GetCameraTarget();
    runtime.layout.scrollTo(x, y);
}
// Куда смотреть камере: Олли чуть впереди и выше, в пределах макета.
function GetCameraTarget() {
    const layout = runtime.layout;
    const [viewportWidth, viewportHeight] = runtime.getViewportSize();
    const visibleWidth = viewportWidth / layout.scale;
    const visibleHeight = viewportHeight / layout.scale;
    const halfWidth = visibleWidth / 2;
    const halfHeight = visibleHeight / 2;
    let x = olly.x + olly.behaviors.Platform.vectorX * CAMERA_LOOK_AHEAD;
    // На арене босса фиксируем камеру у правого края, чтобы сцена/подиум
    // на слое «Фон» (с параллаксом) стояли под боссом неподвижно.
    if ((automaton && automatonPhase !== "sleep" && automatonPhase !== "dead")
        || (boss && bossPhase !== "sleep" && bossPhase !== "dead")
        || (shepherd && shepherdPhase !== "sleep" && shepherdPhase !== "dead")
        || (perfect && perfectPhase !== "sleep" && perfectPhase !== "dead"))
        x = layout.width - halfWidth;
    const y = olly.y - visibleHeight * CAMERA_HEIGHT_BIAS;
    return [
        Clamp(x, halfWidth, layout.width - halfWidth),
        Clamp(y, halfHeight, layout.height - halfHeight),
    ];
}
// Упал ниже карты — возвращаем на старт.
function CheckFellOutOfLevel() {
    if (olly.y < runtime.layout.height + FALL_MARGIN)
        return;
    olly.x = spawnX;
    olly.y = spawnY;
    StopClimbing(0);
    olly.behaviors.Platform.setVector(0, 0);
    SnapCameraToOlly();
}
// Олли вошёл в портал (или, если портала нет, дошёл до правого края) —
// следующий уровень. Если на уровне есть босс — только когда он побеждён и
// Олли подобрал выпавшее из него ядро-воспоминание (bossStruck в фазе dead =
// ядро уже выпало, core === null = подобрано).
function CheckLevelExit() {
    const bearDone = !boss || (bossPhase === "dead" && bossStruck && core === null);
    const automatonDone = !automaton || (automatonPhase === "dead" && automatonStruck && core === null);
    const shepherdDone = !shepherd || (shepherdPhase === "dead" && shepherdStruck && core === null);
    const perfectDone = !perfect || (perfectPhase === "dead" && perfectStruck && core === null);
    const open = bearDone && automatonDone && shepherdDone && perfectDone;
    UpdatePortal(open);
    if (!open)
        return;
    if (portal) {
        const half = portal.width * PORTAL_INNER;
        if (!OllyInBox(portal.x - half, portal.y - portal.height, portal.x + half, portal.y))
            return;
    }
    else if (olly.x < runtime.layout.width - EXIT_MARGIN)
        return;
    const idx = LEVELS.indexOf(runtime.layout.name);
    if (idx < 0)
        return;
    const nextLayout = idx + 1 < LEVELS.length ? LEVELS[idx + 1] : LEVELS[0];
    leavingLevel = true;
    runtime.goToLayout(nextLayout);
}
// Разжигает портал, когда Олли рядом и выход открыт, и гасит, когда нет.
function UpdatePortal(open) {
    if (!portal)
        return;
    const awake = open && Math.abs(olly.x - portal.x) < PORTAL_WAKE;
    portalTimeLeft = Math.max(0, portalTimeLeft - runtime.dt);
    // Начатая вспышка или затухание доигрываются до конца.
    if (portalTimeLeft > 0)
        return;
    if (portalPhase === "Opening")
        SetPortalPhase("Open", 0);
    else if (portalPhase === "Closing")
        SetPortalPhase("Closed", 0);
    else if (portalPhase === "Closed" && awake)
        SetPortalPhase("Opening", PORTAL_OPENING_TIME);
    else if (portalPhase === "Open" && !awake)
        SetPortalPhase("Closing", PORTAL_CLOSING_TIME);
}
// Включает анимацию портала; имя фазы — имя анимации.
function SetPortalPhase(phase, time) {
    portalPhase = phase;
    portalTimeLeft = time;
    portal?.setAnimation(phase, "beginning");
}
// Паутина, заряд дрона, мини-печь и босс старой мастерской (Автоматон-Печь)
function ShootWeb(x, y, direction) {
    const web = runtime.objects.Web.createInstance(GAME_LAYER, x, y);
    web.setSize(WEB_WIDTH, WEB_HEIGHT);
    web.setAnimation(direction > 0 ? "FlyR" : "FlyL", "beginning");
    webStates.set(web.uid, { direction, life: WEB_LIFE });
}
function UpdateWebs(dt) {
    for (const web of runtime.objects.Web.getAllInstances()) {
        const state = webStates.get(web.uid);
        if (!state)
            continue;
        web.x += state.direction * WEB_SPEED * dt;
        state.life -= dt;
        let gone = state.life <= 0;
        if (!gone && swing && swing.testOverlap(web))
            gone = true;
        else if (!gone && web.testOverlap(olly)) {
            ApplyWebSlow();
            gone = true;
        }
        else if (!gone && (runtime.collisions.testOverlapAny(web, runtime.objects.Ground.instances())
            || runtime.collisions.testOverlapAny(web, runtime.objects.Wall.instances())))
            gone = true;
        if (gone) {
            webStates.delete(web.uid);
            web.destroy();
        }
    }
}
function ApplyWebSlow() {
    webSlowLeft = WEB_HOLD;
    olly.behaviors.Platform.maxSpeed = ollyMaxSpeed * WEB_SLOW;
    if (!webOverlay) {
        webOverlay = runtime.objects.Web.createInstance(GAME_LAYER, olly.x, olly.y - OLLY_HITBOX_HEIGHT * 0.45);
        webOverlay.setSize(24, 24);
        webOverlay.setAnimation("Stuck", "beginning");
    }
}
function UpdateWebSlow(dt) {
    if (webSlowLeft <= 0)
        return;
    webSlowLeft -= dt;
    if (webOverlay) {
        webOverlay.x = olly.x;
        webOverlay.y = olly.y - OLLY_HITBOX_HEIGHT * 0.45;
        webOverlay.moveAdjacentToInstance(olly, true);
    }
    if (webSlowLeft <= 0) {
        olly.behaviors.Platform.maxSpeed = ollyMaxSpeed;
        webOverlay?.destroy();
        webOverlay = null;
    }
}
function ShootDroneBolt(x, y) {
    const bolt = runtime.objects.DroneBolt.createInstance(GAME_LAYER, x, y);
    bolt.setSize(BOLT_WIDTH, BOLT_HEIGHT);
    bolt.setAnimation("Fly", "beginning");
    const angle = Math.atan2(olly.y - OLLY_HITBOX_HEIGHT / 2 - y, olly.x - x);
    bolt.angle = angle;
    boltStates.set(bolt.uid, {
        vx: Math.cos(angle) * BOLT_SPEED,
        vy: Math.sin(angle) * BOLT_SPEED,
        life: BOLT_LIFE,
    });
}
function UpdateBolts(dt) {
    for (const bolt of runtime.objects.DroneBolt.getAllInstances()) {
        const state = boltStates.get(bolt.uid);
        if (!state)
            continue;
        bolt.x += state.vx * dt;
        bolt.y += state.vy * dt;
        state.life -= dt;
        let gone = state.life <= 0;
        if (!gone && swing && swing.testOverlap(bolt))
            gone = true;
        else if (!gone && bolt.testOverlap(olly)) {
            HurtOlly(bolt.x);
            gone = true;
        }
        else if (!gone && (runtime.collisions.testOverlapAny(bolt, runtime.objects.Ground.instances())
            || runtime.collisions.testOverlapAny(bolt, runtime.objects.Wall.instances())))
            gone = true;
        if (gone) {
            boltStates.delete(bolt.uid);
            bolt.destroy();
        }
    }
}
function CollectFurnaces() {
    for (const instance of runtime.objects.Furnace.instances())
        furnaceStates.set(instance.uid, {
            instance,
            mode: "idle",
            timeLeft: 0,
            cooldownLeft: 0.4,
        });
}
function DamageFurnacesInSwing() {
    if (!swing)
        return;
    for (const state of furnaceStates.values()) {
        const furnace = state.instance;
        if (state.mode === "dying" || swingHitUids.has(furnace.uid) || !swing.testOverlap(furnace))
            continue;
        swingHitUids.add(furnace.uid);
        furnace.instVars.health -= CurrentSwingDamage();
        if (furnace.instVars.health > 0) {
            state.mode = "hurt";
            state.timeLeft = FURNACE_HURT_TIME;
            SetFurnaceAnimation(state, "beginning");
        }
        else {
            state.mode = "dying";
            state.timeLeft = FURNACE_EXPLODE_TIME;
            furnace.isCollisionEnabled = false;
            SetFurnaceAnimation(state, "beginning");
            DropPart(furnace.x, furnace.y);
        }
    }
}
function UpdateFurnaces(dt) {
    for (const state of furnaceStates.values()) {
        const furnace = state.instance;
        state.cooldownLeft = Math.max(0, state.cooldownLeft - dt);
        switch (state.mode) {
            case "idle":
                if (state.cooldownLeft <= 0
                    && Math.abs(olly.x - furnace.x) <= FURNACE_SIGHT_X
                    && Math.abs(olly.y - furnace.y) <= FURNACE_SIGHT_Y) {
                    state.mode = "power";
                    state.timeLeft = FURNACE_POWER_TIME;
                    SetFurnaceAnimation(state, "beginning");
                    continue;
                }
                break;
            case "power":
                state.timeLeft -= dt;
                if (state.timeLeft <= 0) {
                    state.mode = "suck";
                    state.timeLeft = FURNACE_SUCK_TIME;
                    SetFurnaceAnimation(state, "beginning");
                    continue;
                }
                break;
            case "suck":
                state.timeLeft -= dt;
                PullToward(furnace.x, furnace.y - 16, FURNACE_PULL, FURNACE_RANGE, dt);
                if (furnace.testOverlap(olly))
                    HurtOlly(furnace.x);
                if (state.timeLeft <= 0) {
                    state.mode = "idle";
                    state.cooldownLeft = FURNACE_COOLDOWN;
                }
                break;
            case "hurt":
                state.timeLeft -= dt;
                if (state.timeLeft <= 0) {
                    state.mode = "idle";
                    state.cooldownLeft = 0.5;
                }
                break;
            case "dying":
                state.timeLeft -= dt;
                if (state.timeLeft <= 0) {
                    furnaceStates.delete(furnace.uid);
                    furnace.destroy();
                }
                continue;
        }
        SetFurnaceAnimation(state, "current-frame");
    }
}
// Печь всегда смотрит туда же, куда смотрит Олли (по заданию дизайнера).
function SetFurnaceAnimation(state, from) {
    const action = state.mode === "idle" ? "Idle"
        : state.mode === "power" ? "Power"
            : state.mode === "suck" ? "Suck"
                : state.mode === "hurt" ? "Hurt"
                    : "Explode";
    const name = action + (facing > 0 ? "R" : "L");
    const furnace = state.instance;
    if (from === "beginning")
        furnace.setAnimation(name, "beginning");
    else if (furnace.animationName !== name) {
        const sameAction = furnace.animationName.slice(0, -1) === action;
        furnace.setAnimation(name, sameAction ? "current-frame" : "beginning");
    }
}
// Притягивает Олли, наземных врагов, детали и снаряды к точке (cx, cy).
function PullToward(cx, cy, pullSpeed, range, dt) {
    const dxOlly = cx - olly.x;
    if (Math.abs(dxOlly) <= range && Math.abs(cy - (olly.y - OLLY_HITBOX_HEIGHT / 2)) <= 70) {
        const step = Math.min(Math.abs(dxOlly), pullSpeed * dt);
        olly.x = Clamp(olly.x + Math.sign(dxOlly) * step, OLLY_HITBOX_WIDTH / 2, runtime.layout.width - OLLY_HITBOX_WIDTH / 2);
    }
    for (const state of enemyStates.values()) {
        if (state.mode === "dying" || state.kind.flying)
            continue;
        const enemy = state.instance;
        const dx = cx - enemy.x;
        if (Math.abs(dx) <= range && Math.abs(cy - enemy.y) <= 50) {
            const [left, right] = EnemyBounds(state);
            enemy.x = Clamp(enemy.x + Math.sign(dx) * Math.min(Math.abs(dx), pullSpeed * 0.7 * dt), left, right);
        }
    }
    SwallowLoose(cx, cy, pullSpeed * 1.4, range, dt);
}
function SwallowLoose(cx, cy, speed, range, dt) {
    for (const part of runtime.objects.Part.getAllInstances()) {
        const dist = Math.hypot(cx - part.x, cy - part.y);
        if (dist > range)
            continue;
        if (dist < SWALLOW_DISTANCE) {
            partStates.delete(part.uid);
            part.destroy();
            continue;
        }
        part.x += ((cx - part.x) / dist) * speed * dt;
        part.y += ((cy - part.y) / dist) * speed * dt;
    }
    for (const web of runtime.objects.Web.getAllInstances()) {
        if (!webStates.has(web.uid))
            continue;
        if (Math.hypot(cx - web.x, cy - web.y) < SWALLOW_DISTANCE) {
            webStates.delete(web.uid);
            web.destroy();
        }
    }
    for (const bolt of runtime.objects.DroneBolt.getAllInstances()) {
        if (Math.hypot(cx - bolt.x, cy - bolt.y) < SWALLOW_DISTANCE) {
            boltStates.delete(bolt.uid);
            bolt.destroy();
        }
    }
}
function CollectAutomaton() {
    automaton = runtime.objects.Automaton.getFirstInstance();
    if (!automaton)
        return;
    const support = SupportBelow(automaton.x, automaton.y - BOSS_SNAP);
    automatonFloorY = support ? support.y : automaton.y;
    automaton.y = automatonFloorY;
    automatonMaxHealth = automaton.instVars.health;
    automatonFacing = -1;
    SetAutomatonFrame("Idle", 0);
}
function SetAutomatonPhase(phase) {
    automatonPhase = phase;
    automatonTime = 0;
    automatonStruck = false;
    if (phase === "rest")
        automatonHurtThisRest = false;
}
function SetAutomatonFrame(name, frame) {
    if (!automaton)
        return;
    const animation = automatonFacing > 0 ? name : name + "L";
    if (automaton.animationName !== animation)
        automaton.setAnimation(animation, "beginning");
    if (automaton.animationFrame !== frame)
        automaton.animationFrame = frame;
}
function UpdateAutomaton(dt) {
    if (!automaton)
        return;
    automatonTime += dt;
    if (automaton.opacity < 1)
        automaton.opacity = Math.min(1, automaton.opacity + dt * BOSS_FADE_BACK);
    switch (automatonPhase) {
        case "sleep":
            SetAutomatonFrame("Idle", Math.floor(automatonTime * AUTOMATON_IDLE_FPS) % 8);
            if (olly.x > automaton.x - AUTOMATON_WAKE_DISTANCE) {
                automatonFacing = olly.x >= automaton.x ? 1 : -1;
                SetAutomatonPhase("rest");
            }
            break;
        case "rest":
            {
                automatonFacing = olly.x >= automaton.x ? 1 : -1;
                SetAutomatonFrame("Idle", Math.floor(automatonTime * AUTOMATON_IDLE_FPS) % 8);
                const restLen = automaton.instVars.health * 2 <= automatonMaxHealth
                    ? AUTOMATON_REST_ENRAGED : AUTOMATON_REST;
                if (automatonTime < restLen)
                    break;
                if (Math.abs(olly.x - automaton.x) > AUTOMATON_CLOSE_RANGE)
                    SetAutomatonPhase("suck");
                else {
                    const roll = Math.random();
                    SetAutomatonPhase(roll < 0.36 ? "flame1" : roll < 0.72 ? "flame2" : "beam");
                }
                break;
            }
        case "flame1":
        case "flame2":
            {
                const anim = automatonPhase === "flame1" ? "Flame1" : "Flame2";
                const frame = FrameAt(AUTOMATON_FLAME_FRAMES, automatonTime);
                if (frame < 0) {
                    SetAutomatonPhase("rest");
                    break;
                }
                SetAutomatonFrame(anim, frame);
                if (frame >= 1 && frame <= 4 && !automatonStruck) {
                    const x0 = automatonFacing > 0 ? automaton.x : automaton.x - AUTOMATON_FLAME_REACH;
                    const x1 = automatonFacing > 0 ? automaton.x + AUTOMATON_FLAME_REACH : automaton.x;
                    if (OllyInBox(x0, automaton.y - AUTOMATON_FLAME_HEIGHT, x1, automaton.y - 6)) {
                        automatonStruck = true;
                        HurtOlly(automaton.x, BOSS_PUSH_X, BOSS_PUSH_Y);
                    }
                }
                break;
            }
        case "beam":
            {
                const frame = FrameAt(AUTOMATON_BEAM_FRAMES, automatonTime);
                if (frame < 0) {
                    SetAutomatonPhase("rest");
                    break;
                }
                SetAutomatonFrame("Beam", frame);
                if (frame >= 3 && frame <= 6 && !automatonStruck) {
                    const x0 = automatonFacing > 0 ? automaton.x : automaton.x - AUTOMATON_BEAM_REACH;
                    const x1 = automatonFacing > 0 ? automaton.x + AUTOMATON_BEAM_REACH : automaton.x;
                    if (OllyInBox(x0, automaton.y - AUTOMATON_BEAM_HEIGHT, x1, automaton.y - 4)) {
                        automatonStruck = true;
                        HurtOlly(automaton.x, BOSS_PUSH_X * 1.5, BOSS_PUSH_Y * 1.2, 2);
                    }
                }
                break;
            }
        case "suck":
            {
                const frame = FrameAt(AUTOMATON_SUCK_FRAMES, automatonTime);
                if (frame < 0) {
                    SetAutomatonPhase("rest");
                    break;
                }
                SetAutomatonFrame("Suck", frame);
                if (frame >= 2 && frame <= 5) {
                    PullToward(automaton.x, automaton.y - 28, AUTOMATON_SUCK_PULL, AUTOMATON_SUCK_RANGE, dt);
                    if (!automatonStruck && Math.abs(olly.x - automaton.x) < AUTOMATON_VORTEX_HIT
                        && Math.abs(olly.y - automaton.y) < 34) {
                        automatonStruck = true;
                        HurtOlly(automaton.x, BOSS_PUSH_X, BOSS_PUSH_Y);
                    }
                }
                break;
            }
        case "hurt":
            {
                const frame = FrameAt(AUTOMATON_HURT_FRAMES, automatonTime);
                if (frame < 0)
                    SetAutomatonPhase("rest");
                else
                    SetAutomatonFrame("Hurt", frame);
                break;
            }
        case "dead":
            {
                const frame = FrameAt(AUTOMATON_DIE_FRAMES, automatonTime);
                SetAutomatonFrame("Die", frame < 0 ? AUTOMATON_DIE_FRAMES.length - 1 : frame);
                if (frame < 0 && !automatonStruck) {
                    automatonStruck = true;
                    coreBaseY = automatonFloorY - CORE_HOVER;
                    core = runtime.objects.Core.createInstance(GAME_LAYER, automaton.x - automatonFacing * 14, coreBaseY);
                    core.setSize(26, 26);
                    core.setAnimation("Furnace", "beginning");
                }
                break;
            }
    }
}
function DamageAutomatonInSwing() {
    if (!automaton || !swing || automatonPhase === "sleep" || automatonPhase === "dead")
        return;
    if (swingHitUids.has(automaton.uid) || !swing.testOverlap(automaton))
        return;
    swingHitUids.add(automaton.uid);
    automaton.instVars.health -= CurrentSwingDamage();
    automaton.opacity = BOSS_HIT_OPACITY;
    if (automaton.instVars.health <= 0) {
        automaton.opacity = 1;
        SetAutomatonPhase("dead");
        return;
    }
    if (automatonPhase === "rest" && !automatonHurtThisRest) {
        automatonHurtThisRest = true;
        SetAutomatonPhase("hurt");
    }
}
function UpdateScorch(dt) {
    if (upgradeGlowLeft > 0) {
        upgradeGlowLeft = Math.max(0, upgradeGlowLeft - dt);
        const g = upgradeGlowLeft / 0.55;
        olly.colorRgb = [1, 1 - 0.12 * g, 1 - 0.45 * g];
        return;
    }
    if (scorchLeft <= 0)
        return;
    scorchLeft = Math.max(0, scorchLeft - dt);
    const k = scorchLeft / SCORCH_TIME;
    olly.colorRgb = [1 - 0.45 * k, 1 - 0.55 * k, 1 - 0.6 * k];
}
const loc34Enemies = new Map();
const tankBoltStates = new Map();
const jetBombStates = new Map();
const turretBoltStates = new Map();
const darkOrbStates = new Map();
const SHEPHERD_IDLE_FPS = 7;
const SHEPHERD_RUN_FPS = 12;
const SHEPHERD_WAKE_DISTANCE = 225;
const SHEPHERD_ROAM = 135;
const SHEPHERD_REST = 0.85;
const SHEPHERD_REST_ENRAGED = 0.48;
const SHEPHERD_RUN_SPEED = 165;
const SHEPHERD_CLAW_FRAMES = [0.10, 0.09, 0.09, 0.10, 0.12, 0.16];
const SHEPHERD_LEAP_FRAMES = [0.10, 0.10, 0.12, 0.12, 0.12, 0.14, 0.20];
const SHEPHERD_HURT_FRAMES = [0.10, 0.14];
const SHEPHERD_DIE_FRAMES = [0.16, 0.16, 0.16, 0.16, 0.18, 0.24];
const SHEPHERD_CLAW_RANGE = 68;
const SHEPHERD_SHOCK_RADIUS = 95;
let shepherd = null;
let shepherdPhase = "sleep";
let shepherdTime = 0;
let shepherdFacing = -1;
let shepherdFloorY = 0;
let shepherdLeft = 0;
let shepherdRight = 0;
let shepherdVX = 0;
let shepherdVY = 0;
let shepherdAirborne = false;
let shepherdStruck = false;
let shepherdHurtThisRest = false;
let shepherdMaxHealth = 1;
const PERFECT_IDLE_FPS = 6;
const PERFECT_WAKE_DISTANCE = 235;
const PERFECT_REST = 1.0;
const PERFECT_REST_ENRAGED = 0.58;
const PERFECT_CAST_FRAMES = [0.12, 0.12, 0.12, 0.14, 0.18];
const PERFECT_AURA_FRAMES = [0.14, 0.14, 0.14, 0.14, 0.18, 0.28];
const PERFECT_BARRAGE_FRAMES = [0.14, 0.14, 0.16, 0.18, 0.18, 0.24];
const PERFECT_DIE_FRAMES = [0.18, 0.18, 0.18, 0.20, 0.20, 0.22, 0.28];
let perfect = null;
let perfectPhase = "sleep";
let perfectTime = 0;
let perfectFacing = -1;
let perfectFloorY = 0;
let perfectStruck = false;
let perfectMaxHealth = 1;
function CollectLoc34() {
    loc34Enemies.clear();
    tankBoltStates.clear();
    jetBombStates.clear();
    turretBoltStates.clear();
    darkOrbStates.clear();
    const addPatrol = (list, kind, fallbackSpeed) => {
        for (const inst of list) {
            const pl = inst.instVars.PatrolLeft || (inst.x - 80);
            const pr = inst.instVars.PatrolRight || (inst.x + 80);
            loc34Enemies.set(inst.uid, {
                instance: inst,
                kind,
                left: Math.min(pl, pr),
                right: Math.max(pl, pr),
                baseSpeed: inst.instVars.Speed || fallbackSpeed,
                startY: inst.y,
                mode: "patrol",
                direction: -1,
                timeLeft: 0,
                cooldownLeft: 0.4,
                hitDone: false,
                bobShift: Math.random() * Math.PI * 2,
            });
        }
    };
    const addYard = (list, kind, speed) => {
        for (const inst of list) {
            const r = inst.instVars.patrolRange || 100;
            loc34Enemies.set(inst.uid, {
                instance: inst,
                kind,
                left: inst.x - r,
                right: inst.x + r,
                baseSpeed: speed,
                startY: inst.y,
                mode: "patrol",
                direction: -1,
                timeLeft: 0,
                cooldownLeft: 0.4,
                hitDone: false,
                bobShift: Math.random() * Math.PI * 2,
            });
        }
    };
    addYard(runtime.objects.Mutt.instances(), "mutt", 55);
    addYard(runtime.objects.Dachshund.instances(), "dachshund", 48);
    addYard(runtime.objects.Crow.instances(), "crow", 60);
    addPatrol(runtime.objects.Tank.instances(), "tank", 28);
    addPatrol(runtime.objects.Jet.instances(), "jet", 68);
    for (const turret of runtime.objects.Turret.instances()) {
        loc34Enemies.set(turret.uid, {
            instance: turret,
            kind: "turret",
            left: turret.x,
            right: turret.x,
            baseSpeed: 0,
            startY: turret.y,
            mode: "patrol",
            direction: -1,
            timeLeft: 0,
            cooldownLeft: 0.6,
            hitDone: false,
            bobShift: 0,
        });
    }
    shepherd = runtime.objects.Shepherd.getFirstInstance();
    shepherdPhase = "sleep";
    shepherdTime = 0;
    shepherdFacing = -1;
    shepherdVX = shepherdVY = 0;
    shepherdAirborne = false;
    shepherdStruck = false;
    shepherdHurtThisRest = false;
    if (shepherd) {
        const sup = SupportBelow(shepherd.x, shepherd.y - BOSS_SNAP);
        shepherdFloorY = sup ? sup.y : shepherd.y;
        shepherd.y = shepherdFloorY;
        shepherdLeft = Math.max(sup ? sup.x + 40 : 0, shepherd.x - SHEPHERD_ROAM);
        shepherdRight = Math.min(sup ? sup.x + sup.width - 40 : runtime.layout.width, shepherd.x + SHEPHERD_ROAM);
        shepherdMaxHealth = shepherd.instVars.health || 14;
        SetShepherdFrame("Idle", 0);
    }
    perfect = runtime.objects.Perfect.getFirstInstance();
    perfectPhase = "sleep";
    perfectTime = 0;
    perfectFacing = -1;
    perfectStruck = false;
    if (perfect) {
        const sup = SupportBelow(perfect.x, perfect.y - BOSS_SNAP);
        perfectFloorY = sup ? sup.y : perfect.y;
        perfect.y = perfectFloorY;
        perfectMaxHealth = perfect.instVars.Health || 20;
        SetPerfectFrame("Idle", 0);
    }
}
function DamageLoc34InSwing() {
    if (!swing)
        return;
    const dmg = CurrentSwingDamage();
    for (const st of loc34Enemies.values()) {
        const e = st.instance;
        if (st.mode === "dying" || swingHitUids.has(e.uid) || !swing.testOverlap(e))
            continue;
        swingHitUids.add(e.uid);
        const isYard = st.kind === "mutt" || st.kind === "dachshund" || st.kind === "crow";
        const vars = e.instVars;
        const key = isYard ? "health" : "Health";
        vars[key] = (vars[key] || 1) - dmg;
        const hpLeft = vars[key];
        if (hpLeft > 0) {
            if (st.kind === "mutt" || st.kind === "dachshund" || st.kind === "crow") {
                e.x = Clamp(e.x + facing * SWING_KNOCKBACK, st.left, st.right);
                st.mode = "hurt";
                st.timeLeft = 0.28;
                st.direction = facing > 0 ? -1 : 1;
                SetLoc34Anim(st, "beginning");
            }
            else {
                e.opacity = 0.5;
            }
        }
        else {
            st.mode = "dying";
            st.timeLeft = 0.55;
            e.opacity = 1;
            e.isCollisionEnabled = false;
            e.setAnimation("Explode", "beginning");
            const flying = st.kind === "crow" || st.kind === "jet";
            DropPart(e.x, flying ? FloorBelow(e.x, e.y) : e.y);
        }
    }
    if (shepherd && shepherdPhase !== "sleep" && shepherdPhase !== "dead"
        && !swingHitUids.has(shepherd.uid) && swing.testOverlap(shepherd)) {
        swingHitUids.add(shepherd.uid);
        shepherd.instVars.health = (shepherd.instVars.health || 1) - dmg;
        shepherd.opacity = BOSS_HIT_OPACITY;
        if (shepherd.instVars.health <= 0) {
            shepherd.opacity = 1;
            shepherdAirborne = false;
            shepherd.y = shepherdFloorY;
            SetShepherdPhase("dead");
        }
        else if (shepherdPhase === "rest" && !shepherdHurtThisRest) {
            shepherdHurtThisRest = true;
            SetShepherdPhase("hurt");
        }
    }
    if (perfect && perfectPhase !== "sleep" && perfectPhase !== "dead"
        && !swingHitUids.has(perfect.uid) && swing.testOverlap(perfect)) {
        swingHitUids.add(perfect.uid);
        perfect.instVars.Health = (perfect.instVars.Health || 1) - dmg;
        perfect.opacity = BOSS_HIT_OPACITY;
        if (perfect.instVars.Health <= 0) {
            perfect.opacity = 1;
            SetPerfectPhase("dead");
        }
    }
}
function SetLoc34Anim(st, from) {
    const e = st.instance;
    let action;
    if (st.kind === "turret")
        action = st.mode === "attack" ? "Attack" : "Idle";
    else if (st.kind === "tank" || st.kind === "jet")
        action = st.mode === "attack" ? "Attack" : "Run";
    else
        action = st.mode === "patrol" ? "Run"
            : st.mode === "dash" ? "Dash"
                : st.mode === "attack" ? "Attack"
                    : "Hurt";
    const name = action + (st.direction > 0 ? "R" : "L");
    if (from === "beginning")
        e.setAnimation(name, "beginning");
    else if (e.animationName !== name) {
        const same = e.animationName.slice(0, -1) === action;
        e.setAnimation(name, same ? "current-frame" : "beginning");
    }
}
function UpdateLoc34(dt) {
    for (const st of loc34Enemies.values()) {
        const e = st.instance;
        st.cooldownLeft = Math.max(0, st.cooldownLeft - dt);
        if (e.opacity < 1)
            e.opacity = Math.min(1, e.opacity + dt * 2.5);
        if (st.mode === "dying") {
            st.timeLeft -= dt;
            if (st.timeLeft <= 0) {
                loc34Enemies.delete(e.uid);
                e.destroy();
            }
            continue;
        }
        if (st.mode === "hurt") {
            st.timeLeft -= dt;
            if (st.timeLeft <= 0) {
                st.mode = "patrol";
                st.cooldownLeft = 0.45;
            }
            continue;
        }
        const dx = olly.x - e.x;
        const adx = Math.abs(dx);
        const ady = Math.abs(olly.y - e.y);
        if (st.kind === "turret") {
            st.direction = dx >= 0 ? 1 : -1;
            if (st.mode === "attack") {
                st.timeLeft -= dt;
                if (!st.hitDone && st.timeLeft <= 0.28) {
                    st.hitDone = true;
                    SpawnLoc34Projectile("turret", e.x + st.direction * 18, e.y - 24, st.direction, 0);
                }
                if (st.timeLeft <= 0) {
                    st.mode = "patrol";
                    st.cooldownLeft = 1.15;
                }
            }
            else if (st.cooldownLeft <= 0 && adx <= 215 && ady <= 70) {
                st.mode = "attack";
                st.timeLeft = 0.58;
                st.hitDone = false;
                SetLoc34Anim(st, "beginning");
                continue;
            }
            SetLoc34Anim(st, "current-frame");
            if (e.testOverlap(olly))
                HurtOlly(e.x);
            continue;
        }
        if (st.kind === "tank") {
            if (st.mode === "attack") {
                st.timeLeft -= dt;
                if (!st.hitDone && st.timeLeft <= 0.35) {
                    st.hitDone = true;
                    SpawnLoc34Projectile("tank", e.x + st.direction * 22, e.y - 20, st.direction, 0);
                }
                if (st.timeLeft <= 0) {
                    st.mode = "patrol";
                    st.cooldownLeft = 1.6;
                }
            }
            else if (st.cooldownLeft <= 0 && adx <= 200 && ady <= 55) {
                st.direction = dx >= 0 ? 1 : -1;
                st.mode = "attack";
                st.timeLeft = 0.70;
                st.hitDone = false;
                SetLoc34Anim(st, "beginning");
                continue;
            }
            else {
                e.x += st.direction * st.baseSpeed * dt;
                if (e.x <= st.left) {
                    e.x = st.left;
                    st.direction = 1;
                }
                else if (e.x >= st.right) {
                    e.x = st.right;
                    st.direction = -1;
                }
            }
            SetLoc34Anim(st, "current-frame");
            if (e.testOverlap(olly))
                HurtOlly(e.x);
            continue;
        }
        if (st.kind === "jet") {
            e.x += st.direction * st.baseSpeed * dt;
            if (e.x <= st.left) {
                e.x = st.left;
                st.direction = 1;
            }
            else if (e.x >= st.right) {
                e.x = st.right;
                st.direction = -1;
            }
            e.y = st.startY + Math.sin(runtime.gameTime * 2.5 + st.bobShift) * 4;
            if (st.mode === "attack") {
                st.timeLeft -= dt;
                if (!st.hitDone && st.timeLeft <= 0.32) {
                    st.hitDone = true;
                    SpawnLoc34Projectile("jet", e.x, e.y + 12, st.direction * 0.3, 1);
                }
                if (st.timeLeft <= 0) {
                    st.mode = "patrol";
                    st.cooldownLeft = 1.9;
                }
            }
            else if (st.cooldownLeft <= 0 && adx <= 135 && olly.y > e.y) {
                st.mode = "attack";
                st.timeLeft = 0.70;
                st.hitDone = false;
                SetLoc34Anim(st, "beginning");
                continue;
            }
            SetLoc34Anim(st, "current-frame");
            if (e.testOverlap(olly))
                HurtOlly(e.x);
            continue;
        }
        // Mutt, Dachshund, Crow
        const flying = st.kind === "crow";
        const sightX = st.kind === "crow" ? 160 : st.kind === "mutt" ? 150 : 135;
        const sightY = flying ? 130 : 38;
        const dashSpeed = st.kind === "dachshund" ? 140 : st.kind === "mutt" ? 128 : 112;
        const atkRange = st.kind === "crow" ? 28 : 30;
        if (st.mode === "attack") {
            st.timeLeft -= dt;
            if (!st.hitDone && st.timeLeft <= 0.25) {
                st.hitDone = true;
                if (adx <= atkRange + 14 && ady <= 34)
                    HurtOlly(e.x, ATTACK_PUSH_X, ATTACK_PUSH_Y);
            }
            if (st.timeLeft <= 0) {
                st.mode = "patrol";
                st.cooldownLeft = 0.85;
            }
        }
        else if (st.mode === "dash") {
            st.direction = dx >= 0 ? 1 : -1;
            e.x = Clamp(e.x + st.direction * dashSpeed * dt, st.left, st.right);
            if (flying) {
                const targetY = olly.y - OLLY_HITBOX_HEIGHT * 0.6;
                e.y += Clamp(targetY - e.y, -95 * dt, 95 * dt);
            }
            if (adx <= atkRange && ady <= 34 && st.cooldownLeft <= 0) {
                st.mode = "attack";
                st.timeLeft = 0.50;
                st.hitDone = false;
                SetLoc34Anim(st, "beginning");
                continue;
            }
            else if (adx > sightX * 1.35 || ady > sightY * 1.35)
                st.mode = "patrol";
        }
        else {
            e.x += st.direction * st.baseSpeed * dt;
            if (e.x <= st.left) {
                e.x = st.left;
                st.direction = 1;
            }
            else if (e.x >= st.right) {
                e.x = st.right;
                st.direction = -1;
            }
            if (flying) {
                const bobY = st.startY + Math.sin(runtime.gameTime * 3 + st.bobShift) * 4;
                e.y += Clamp(bobY - e.y, -55 * dt, 55 * dt);
            }
            if (st.cooldownLeft <= 0 && adx <= sightX && ady <= sightY)
                st.mode = "dash";
        }
        SetLoc34Anim(st, "current-frame");
        if (e.testOverlap(olly))
            HurtOlly(e.x);
    }
    UpdateLoc34Projectiles(dt);
    UpdateShepherd(dt);
    UpdatePerfect(dt);
}
function SpawnLoc34Projectile(kind, x, y, dirX, dirY) {
    if (kind === "tank") {
        const p = runtime.objects.TankBolt.createInstance(GAME_LAYER, x, y);
        p.setSize(26.5, 15.6);
        p.setAnimation(dirX >= 0 ? "FlyR" : "FlyL", "beginning");
        tankBoltStates.set(p.uid, { vx: dirX * 195, vy: 0, life: 2.2, homing: 0, speed: 195, damage: 1 });
    }
    else if (kind === "jet") {
        const p = runtime.objects.JetBomb.createInstance(GAME_LAYER, x, y);
        p.setSize(21.8, 10.2);
        p.setAnimation("Default", "beginning");
        const a = Math.atan2(olly.y - OLLY_HITBOX_HEIGHT * 0.5 - y, olly.x - x);
        p.angle = a;
        jetBombStates.set(p.uid, {
            vx: Math.cos(a) * 105, vy: Math.sin(a) * 105,
            life: 3.0, homing: 2.4, speed: 115, damage: 1,
        });
    }
    else if (kind === "turret") {
        const p = runtime.objects.TurretBolt.createInstance(GAME_LAYER, x, y);
        p.setSize(10.9, 7.5);
        p.setAnimation("Default", "beginning");
        turretBoltStates.set(p.uid, { vx: dirX * 235, vy: 0, life: 1.8, homing: 0, speed: 235, damage: 1 });
    }
    else {
        const p = runtime.objects.DarkOrb.createInstance(GAME_LAYER, x, y);
        p.setSize(24, 14);
        p.setAnimation("Default", "beginning");
        const len = Math.hypot(dirX, dirY) || 1;
        const spd = 135;
        darkOrbStates.set(p.uid, {
            vx: (dirX / len) * spd, vy: (dirY / len) * spd,
            life: 3.4, homing: 1.7, speed: spd, damage: 1,
        });
    }
}
function UpdateProjectileGroup(instances, states, dt) {
    for (const p of instances) {
        const st = states.get(p.uid);
        if (!st)
            continue;
        if (st.homing > 0) {
            const desired = Math.atan2(olly.y - OLLY_HITBOX_HEIGHT * 0.5 - p.y, olly.x - p.x);
            const cur = Math.atan2(st.vy, st.vx);
            let diff = desired - cur;
            while (diff > Math.PI)
                diff -= Math.PI * 2;
            while (diff < -Math.PI)
                diff += Math.PI * 2;
            const next = cur + Clamp(diff, -st.homing * dt, st.homing * dt);
            st.vx = Math.cos(next) * st.speed;
            st.vy = Math.sin(next) * st.speed;
            p.angle = next;
        }
        p.x += st.vx * dt;
        p.y += st.vy * dt;
        st.life -= dt;
        let gone = st.life <= 0;
        if (!gone && swing && swing.testOverlap(p))
            gone = true;
        else if (!gone && p.testOverlap(olly)) {
            HurtOlly(p.x, CONTACT_PUSH_X, CONTACT_PUSH_Y, st.damage);
            gone = true;
        }
        else if (!gone && (runtime.collisions.testOverlapAny(p, runtime.objects.Ground.instances())
            || runtime.collisions.testOverlapAny(p, runtime.objects.Wall.instances())))
            gone = true;
        if (gone) {
            states.delete(p.uid);
            p.destroy();
        }
    }
}
function UpdateLoc34Projectiles(dt) {
    UpdateProjectileGroup(runtime.objects.TankBolt.getAllInstances(), tankBoltStates, dt);
    UpdateProjectileGroup(runtime.objects.JetBomb.getAllInstances(), jetBombStates, dt);
    UpdateProjectileGroup(runtime.objects.TurretBolt.getAllInstances(), turretBoltStates, dt);
    UpdateProjectileGroup(runtime.objects.DarkOrb.getAllInstances(), darkOrbStates, dt);
}
// Босс 3-й локации: Механическая овчарка
function SetShepherdPhase(phase) {
    shepherdPhase = phase;
    shepherdTime = 0;
    shepherdStruck = false;
    if (phase === "rest")
        shepherdHurtThisRest = false;
}
function SetShepherdFrame(name, frame) {
    if (!shepherd)
        return;
    const anim = shepherdFacing > 0 ? name : name + "L";
    if (shepherd.animationName !== anim)
        shepherd.setAnimation(anim, "beginning");
    if (shepherd.animationFrame !== frame)
        shepherd.animationFrame = frame;
}
function UpdateShepherd(dt) {
    if (!shepherd)
        return;
    shepherdTime += dt;
    if (shepherd.opacity < 1)
        shepherd.opacity = Math.min(1, shepherd.opacity + dt * BOSS_FADE_BACK);
    switch (shepherdPhase) {
        case "sleep":
            SetShepherdFrame("Idle", Math.floor(shepherdTime * SHEPHERD_IDLE_FPS) % 7);
            if (olly.x > shepherd.x - SHEPHERD_WAKE_DISTANCE) {
                shepherdFacing = olly.x >= shepherd.x ? 1 : -1;
                SetShepherdPhase("rest");
            }
            break;
        case "rest":
            {
                shepherdFacing = olly.x >= shepherd.x ? 1 : -1;
                SetShepherdFrame("Idle", Math.floor(shepherdTime * SHEPHERD_IDLE_FPS) % 7);
                const restLen = shepherd.instVars.health * 2 <= shepherdMaxHealth
                    ? SHEPHERD_REST_ENRAGED : SHEPHERD_REST;
                if (shepherdTime < restLen)
                    break;
                if (Math.abs(olly.x - shepherd.x) <= SHEPHERD_CLAW_RANGE)
                    SetShepherdPhase("claw");
                else if (Math.random() < 0.52)
                    SetShepherdPhase("run");
                else {
                    SetShepherdPhase("leap");
                    shepherdAirborne = true;
                    shepherdVY = -340;
                    const airT = (2 * 340) / BOSS_GRAVITY;
                    shepherdVX = Clamp((olly.x - shepherd.x) / airT, -210, 210);
                }
                break;
            }
        case "run":
            {
                shepherdFacing = olly.x >= shepherd.x ? 1 : -1;
                SetShepherdFrame("Run", Math.floor(shepherdTime * SHEPHERD_RUN_FPS) % 7);
                shepherd.x = Clamp(shepherd.x + shepherdFacing * SHEPHERD_RUN_SPEED * dt, shepherdLeft, shepherdRight);
                if (Math.abs(olly.x - shepherd.x) <= SHEPHERD_CLAW_RANGE || shepherdTime >= 0.95)
                    SetShepherdPhase("claw");
                break;
            }
        case "claw":
            {
                const frame = FrameAt(SHEPHERD_CLAW_FRAMES, shepherdTime);
                if (frame < 0) {
                    SetShepherdPhase("rest");
                    break;
                }
                SetShepherdFrame("Claw", frame);
                if (frame >= 1 && frame <= 3)
                    shepherd.x = Clamp(shepherd.x + shepherdFacing * 135 * dt, shepherdLeft, shepherdRight);
                if (frame >= 2 && frame <= 4 && !shepherdStruck) {
                    const x0 = shepherdFacing > 0 ? shepherd.x : shepherd.x - 56;
                    const x1 = shepherdFacing > 0 ? shepherd.x + 56 : shepherd.x;
                    if (OllyInBox(x0, shepherd.y - 44, x1, shepherd.y)) {
                        shepherdStruck = true;
                        HurtOlly(shepherd.x, BOSS_PUSH_X, BOSS_PUSH_Y);
                    }
                }
                break;
            }
        case "leap":
            {
                if (shepherdAirborne) {
                    shepherdVY += BOSS_GRAVITY * dt;
                    shepherd.x = Clamp(shepherd.x + shepherdVX * dt, shepherdLeft, shepherdRight);
                    shepherd.y += shepherdVY * dt;
                    SetShepherdFrame("Leap", shepherdVY < 0 ? 2 : 4);
                    if (shepherd.y >= shepherdFloorY) {
                        shepherd.y = shepherdFloorY;
                        shepherdAirborne = false;
                        shepherdTime = 0;
                        // Ударная волна по земле
                        TriggerShake(4.5, 0.20);
                        if (olly.behaviors.Platform.isOnFloor
                            && Math.abs(olly.x - shepherd.x) <= SHEPHERD_SHOCK_RADIUS
                            && Math.abs(olly.y - shepherdFloorY) <= 22)
                            HurtOlly(shepherd.x, BOSS_PUSH_X * 1.25, BOSS_PUSH_Y * 1.1, 2);
                    }
                }
                else {
                    const frame = FrameAt(SHEPHERD_LEAP_FRAMES.slice(5), shepherdTime);
                    if (frame < 0)
                        SetShepherdPhase("rest");
                    else
                        SetShepherdFrame("Leap", 5 + frame);
                }
                break;
            }
        case "hurt":
            {
                const frame = FrameAt(SHEPHERD_HURT_FRAMES, shepherdTime);
                if (frame < 0)
                    SetShepherdPhase("rest");
                else
                    SetShepherdFrame("Hurt", frame);
                break;
            }
        case "dead":
            {
                const frame = FrameAt(SHEPHERD_DIE_FRAMES, shepherdTime);
                SetShepherdFrame("Die", frame < 0 ? SHEPHERD_DIE_FRAMES.length - 1 : frame);
                if (frame < 0 && !shepherdStruck) {
                    shepherdStruck = true;
                    coreBaseY = shepherdFloorY - CORE_HOVER;
                    core = runtime.objects.Core.createInstance(GAME_LAYER, shepherd.x, coreBaseY);
                    core.setSize(24, 24);
                    core.setAnimation("Default", "beginning");
                }
                break;
            }
    }
    if ((shepherdPhase === "run" || shepherdPhase === "claw" || shepherdPhase === "leap")
        && shepherd.testOverlap(olly))
        HurtOlly(shepherd.x, BOSS_PUSH_X, BOSS_PUSH_Y);
}
// Финальный босс 4-й локации: «Совершенный» (Perfect)
function SetPerfectPhase(phase) {
    perfectPhase = phase;
    perfectTime = 0;
    perfectStruck = false;
}
function SetPerfectFrame(name, frame) {
    if (!perfect)
        return;
    const anim = perfectFacing > 0 ? name : name + "L";
    if (perfect.animationName !== anim)
        perfect.setAnimation(anim, "beginning");
    if (perfect.animationFrame !== frame)
        perfect.animationFrame = frame;
}
function UpdatePerfect(dt) {
    if (!perfect)
        return;
    perfectTime += dt;
    if (perfect.opacity < 1)
        perfect.opacity = Math.min(1, perfect.opacity + dt * BOSS_FADE_BACK);
    switch (perfectPhase) {
        case "sleep":
            SetPerfectFrame("Idle", Math.floor(perfectTime * PERFECT_IDLE_FPS) % 7);
            if (olly.x > perfect.x - PERFECT_WAKE_DISTANCE) {
                perfectFacing = olly.x >= perfect.x ? 1 : -1;
                SetPerfectPhase("rest");
            }
            break;
        case "rest":
            {
                perfectFacing = olly.x >= perfect.x ? 1 : -1;
                SetPerfectFrame("Idle", Math.floor(perfectTime * PERFECT_IDLE_FPS) % 7);
                const restLen = perfect.instVars.Health * 2 <= perfectMaxHealth
                    ? PERFECT_REST_ENRAGED : PERFECT_REST;
                if (perfectTime < restLen)
                    break;
                const roll = Math.random();
                SetPerfectPhase(roll < 0.40 ? "cast" : roll < 0.70 ? "barrage" : "aura");
                break;
            }
        case "cast":
            {
                const frame = FrameAt(PERFECT_CAST_FRAMES, perfectTime);
                if (frame < 0) {
                    SetPerfectPhase("rest");
                    break;
                }
                SetPerfectFrame("Cast", frame);
                if (frame === 3 && !perfectStruck) {
                    perfectStruck = true;
                    SpawnLoc34Projectile("orb", perfect.x + perfectFacing * 28, perfect.y - 46, olly.x - perfect.x, olly.y - OLLY_HITBOX_HEIGHT * 0.5 - (perfect.y - 46));
                }
                break;
            }
        case "aura":
            {
                const frame = FrameAt(PERFECT_AURA_FRAMES, perfectTime);
                if (frame < 0) {
                    SetPerfectPhase("rest");
                    break;
                }
                SetPerfectFrame("Aura", frame);
                if (frame === 5 && !perfectStruck) {
                    perfectStruck = true;
                    // Тёмная волна по всей арене: оглушает (замедляет) и бьёт, если Олли на земле
                    TriggerShake(5.0, 0.24);
                    if (Math.abs(olly.x - perfect.x) <= 260) {
                        webSlowLeft = Math.max(webSlowLeft, 1.3);
                        olly.behaviors.Platform.maxSpeed = ollyMaxSpeed * 0.4;
                        if (olly.behaviors.Platform.isOnFloor)
                            HurtOlly(perfect.x, BOSS_PUSH_X * 1.15, BOSS_PUSH_Y, 2);
                    }
                }
                break;
            }
        case "barrage":
            {
                const frame = FrameAt(PERFECT_BARRAGE_FRAMES, perfectTime);
                if (frame < 0) {
                    SetPerfectPhase("rest");
                    break;
                }
                SetPerfectFrame("Barrage", frame);
                if (frame === 4 && !perfectStruck) {
                    perfectStruck = true;
                    const angles = [-0.55, -0.28, 0, 0.28, 0.55];
                    const baseA = perfectFacing > 0 ? 0 : Math.PI;
                    for (const da of angles) {
                        const a = baseA + da;
                        SpawnLoc34Projectile("orb", perfect.x + perfectFacing * 22, perfect.y - 36, Math.cos(a), Math.sin(a));
                    }
                }
                break;
            }
        case "dead":
            {
                const frame = FrameAt(PERFECT_DIE_FRAMES, perfectTime);
                SetPerfectFrame("Die", frame < 0 ? PERFECT_DIE_FRAMES.length - 1 : frame);
                if (frame < 0 && !perfectStruck) {
                    perfectStruck = true;
                    coreBaseY = perfectFloorY - CORE_HOVER;
                    core = runtime.objects.Core.createInstance(GAME_LAYER, perfect.x, coreBaseY);
                    core.setSize(28, 28);
                    core.setAnimation("Default", "beginning");
                }
                break;
            }
    }
}
function CurrentSwingDamage() {
    // Третий удар в комбо (когда comboStep уже переключился на 1) бьёт вдвое сильнее
    const isFinisher = comboResetLeft > 0 && comboStep === 1;
    if (isFinisher)
        TriggerShake(2.2, 0.08);
    return isFinisher ? wrenchBaseDamage * 2 : wrenchBaseDamage;
}
function OnCollectPart() {
    collectedParts += 1;
    if (collectedParts % PARTS_PER_HEAL === 0 && ollyHealth < ollyMaxHealth) {
        ollyHealth += 1;
        upgradeGlowLeft = 0.45;
    }
    if (collectedParts === 8) {
        ollyMaxHealth += 1;
        ollyHealth = ollyMaxHealth;
        upgradeGlowLeft = 0.55;
    }
    else if (collectedParts === 16) {
        wrenchBaseDamage = 2;
        upgradeGlowLeft = 0.55;
    }
}
function OnCollectCore() {
    collectedCores += 1;
    ollyMaxHealth += 1;
    ollyHealth = ollyMaxHealth;
    upgradeGlowLeft = 0.55;
}
// Утилиты
// Ограничивает число отрезком.
function Clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
export {};
