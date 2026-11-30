/**
 * Engineering diagrams, drawn in the same convention as the rest of the site:
 * solid ink for the thing itself, dashed measure-blue for construction and
 * dimension geometry, and safety orange reserved for the one element the
 * figure exists to point at.
 *
 * Each entry has a caption that states what to look at, because a diagram
 * nobody knows how to read is decoration.
 */

const ink = "var(--color-ink)";
const measure = "var(--color-measure)";
const signal = "var(--color-signal)";
const hair = "var(--color-hair)";

const L = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: "0.06em",
} as const;

/**
 * A label with a subscript, like θ₁. No font the site ships has Unicode
 * subscript digits, so the digit is drawn small and lowered instead.
 */
function Sub({ base, sub }: { base: string; sub: string }) {
  return (
    <>
      {base}
      <tspan fontSize="8" dy="3">
        {sub}
      </tspan>
    </>
  );
}

function Svg({
  children,
  viewBox,
}: {
  children: React.ReactNode;
  viewBox: string;
}) {
  return (
    <svg viewBox={viewBox} className="h-auto w-full" role="presentation">
      {children}
    </svg>
  );
}

/* ── Frames ──────────────────────────────────────────────────────────── */

function Frames() {
  return (
    <Svg viewBox="0 0 460 220">
      {/* base frame, bottom left */}
      <g stroke={ink} strokeWidth="1.6" fill="none">
        <path d="M70 178 L70 118" />
        <path d="M70 178 L132 178" />
      </g>
      <path d="M70 114 l-4.5 9 l9 0 z" fill={ink} />
      <path d="M136 178 l-9 -4.5 l0 9 z" fill={ink} />
      <text x="54" y="112" fill={ink} {...L}>z</text>
      <text x="140" y="182" fill={ink} {...L}>x</text>
      <text x="46" y="200" fill={ink} {...L}>BASE</text>

      {/* camera frame, upper right, rotated */}
      <g stroke={ink} strokeWidth="1.6" fill="none">
        <path d="M340 60 L392 36" />
        <path d="M340 60 L366 108" />
      </g>
      <path d="M396 34 l-9 -1 l4 9 z" fill={ink} />
      <path d="M368 112 l-8.5 -3 l-0.5 9 z" fill={ink} />
      <text x="400" y="34" fill={ink} {...L}>x</text>
      <text x="368" y="126" fill={ink} {...L}>z</text>
      <text x="278" y="48" fill={ink} {...L}>CAMERA</text>

      {/* the one physical point */}
      <circle cx="200" cy="92" r="5" fill={signal} />
      <text x="188" y="76" fill={signal} {...L}>CUP</text>

      {/* what each frame calls it */}
      <path d="M70 178 L200 92" stroke={measure} strokeWidth="1" strokeDasharray="3 4" fill="none" />
      <path d="M340 60 L200 92" stroke={measure} strokeWidth="1" strokeDasharray="3 4" fill="none" />
      <text x="140" y="202" fill={measure} {...L}>(0.4, 0.1, 0.8)</text>
      <text x="236" y="130" fill={measure} {...L}>(0.2, −0.1, 0.5)</text>

      <text x="72" y="34" fill={ink} {...L} opacity="0.55">
        SAME POINT, DIFFERENT NUMBERS
      </text>
    </Svg>
  );
}

/* ── Two-link arm: forward kinematics ────────────────────────────────── */

function TwoLink() {
  return (
    <Svg viewBox="0 0 460 220">
      <line x1="40" y1="185" x2="420" y2="185" stroke={ink} strokeWidth="1" opacity="0.3" />
      <path d="M80 185 L170 100 L290 130" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M66 185 l14 -16 l14 16 z" fill={ink} />

      {/* reference lines the angles are measured from */}
      <path d="M80 185 L200 185" stroke={measure} strokeWidth="1" strokeDasharray="3 4" />
      <path d="M170 100 L280 100" stroke={measure} strokeWidth="1" strokeDasharray="3 4" />

      <path d="M118 185 A38 38 0 0 0 106 160" stroke={measure} strokeWidth="1.2" fill="none" />
      <path d="M208 100 A38 38 0 0 0 205 112" stroke={measure} strokeWidth="1.2" fill="none" />
      <text x="120" y="164" fill={measure} {...L}><Sub base="θ" sub="1" /></text>
      <text x="212" y="120" fill={measure} {...L}><Sub base="θ" sub="2" /></text>

      <text x="108" y="132" fill={ink} {...L}><Sub base="L" sub="1" /></text>
      <text x="230" y="105" fill={ink} {...L}><Sub base="L" sub="2" /></text>

      <circle cx="80" cy="185" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />
      <circle cx="170" cy="100" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />
      <circle cx="290" cy="130" r="5" fill={signal} />
      <text x="300" y="126" fill={signal} {...L}>(x, y)</text>
    </Svg>
  );
}

/* ── Inverse kinematics: two branches ────────────────────────────────── */

function IkBranches() {
  return (
    <Svg viewBox="0 0 460 220">
      <line x1="40" y1="185" x2="420" y2="185" stroke={ink} strokeWidth="1" opacity="0.3" />
      <path d="M110 185 L200 96 L320 128" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M110 185 L232 172 L320 128" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 5" opacity="0.55" />
      <path d="M96 185 l14 -16 l14 16 z" fill={ink} />

      <circle cx="110" cy="185" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />
      <circle cx="200" cy="96" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />
      <circle cx="232" cy="172" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" opacity="0.55" />
      <circle cx="320" cy="128" r="6" fill={signal} />

      <text x="176" y="82" fill={ink} {...L}>ELBOW UP</text>
      <text x="206" y="196" fill={ink} {...L} opacity="0.65">ELBOW DOWN</text>
      <text x="330" y="124" fill={signal} {...L}>SAME TARGET</text>
    </Svg>
  );
}

/* ── Singularity ─────────────────────────────────────────────────────── */

function Singularity() {
  return (
    <Svg viewBox="0 0 460 220">
      <line x1="40" y1="185" x2="420" y2="185" stroke={ink} strokeWidth="1" opacity="0.3" />
      <path
        d="M300 185 A190 190 0 0 0 -80 185"
        stroke={measure}
        strokeWidth="1"
        strokeDasharray="3 4"
        fill="none"
        opacity="0.5"
        transform="translate(0,0)"
      />
      <path d="M110 185 L215 118 L320 51" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M96 185 l14 -16 l14 16 z" fill={ink} />
      <circle cx="110" cy="185" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />
      <circle cx="215" cy="118" r="6" fill="var(--color-panel)" stroke={ink} strokeWidth="2.5" />

      {/* the direction that has been lost */}
      <path d="M320 51 L392 5" stroke={signal} strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
      <path d="M392 5 l-12 2 l5 8 z" fill={signal} />
      <text x="330" y="30" fill={signal} {...L}>NO MOTION</text>
      <text x="330" y="44" fill={signal} {...L}>THIS WAY</text>
      <text x="120" y="150" fill={ink} {...L}>FULLY EXTENDED</text>
    </Svg>
  );
}

/* ── Friction: stiction discontinuity ────────────────────────────────── */

function Friction() {
  return (
    <Svg viewBox="0 0 460 220">
      <line x1="70" y1="110" x2="410" y2="110" stroke={ink} strokeWidth="1" />
      <line x1="240" y1="30" x2="240" y2="190" stroke={ink} strokeWidth="1" />
      <text x="392" y="126" fill={ink} {...L}>velocity</text>
      <text x="248" y="30" fill={ink} {...L}>friction force</text>

      {/* Coulomb: flat either side, jumping through zero */}
      <path d="M250 70 L410 70" stroke={ink} strokeWidth="2.5" fill="none" />
      <path d="M70 150 L230 150" stroke={ink} strokeWidth="2.5" fill="none" />

      {/* the jump */}
      <path d="M240 52 L240 168" stroke={signal} strokeWidth="2.5" strokeDasharray="5 4" />
      <circle cx="240" cy="52" r="4" fill={signal} />
      <circle cx="240" cy="168" r="4" fill={signal} />
      <text x="252" y="48" fill={signal} {...L}>STICTION: BREAKAWAY</text>
      <text x="252" y="186" fill={signal} {...L}>FORCE EXCEEDS SLIDING</text>

      <path d="M240 70 L250 70" stroke={hair} strokeWidth="1" />
      <text x="150" y="204" fill={measure} {...L}>discontinuous at zero — hard for simulators</text>
    </Svg>
  );
}

/* ── Configuration space ─────────────────────────────────────────────── */

function CSpace() {
  return (
    <Svg viewBox="0 0 460 230">
      <text x="24" y="20" fill={ink} {...L}>WORKSPACE</text>
      <rect x="24" y="30" width="180" height="170" fill="none" stroke={hair} strokeWidth="1" />
      <circle cx="140" cy="90" r="24" fill={ink} opacity="0.18" />
      <circle cx="140" cy="90" r="24" fill="none" stroke={ink} strokeWidth="1.5" />
      <path d="M60 180 L104 128 L150 146" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="180" r="4.5" fill="var(--color-panel)" stroke={ink} strokeWidth="2" />
      <circle cx="104" cy="128" r="4.5" fill="var(--color-panel)" stroke={ink} strokeWidth="2" />

      <path d="M216 115 L252 115" stroke={measure} strokeWidth="1.4" />
      <path d="M252 115 l-9 -4 l0 8 z" fill={measure} />

      <text x="266" y="20" fill={ink} {...L}>CONFIGURATION SPACE</text>
      <rect x="266" y="30" width="170" height="170" fill="none" stroke={hair} strokeWidth="1" />
      <line x1="266" y1="200" x2="436" y2="200" stroke={ink} strokeWidth="1" opacity="0.4" />
      <line x1="266" y1="30" x2="266" y2="200" stroke={ink} strokeWidth="1" opacity="0.4" />
      <text x="418" y="214" fill={ink} {...L}><Sub base="θ" sub="1" /></text>
      <text x="250" y="40" fill={ink} {...L}><Sub base="θ" sub="2" /></text>

      {/* the obstacle, now a strange blob */}
      <path
        d="M320 70 C356 56 392 78 388 108 C384 138 344 152 322 134 C302 118 300 84 320 70 Z"
        fill={signal}
        opacity="0.2"
      />
      <path
        d="M320 70 C356 56 392 78 388 108 C384 138 344 152 322 134 C302 118 300 84 320 70 Z"
        fill="none"
        stroke={signal}
        strokeWidth="1.6"
      />
      <circle cx="292" cy="176" r="4" fill={ink} />
      <text x="298" y="182" fill={ink} {...L}>robot = one point</text>
    </Svg>
  );
}

/* ── Trapezoidal velocity profile ────────────────────────────────────── */

function Trapezoid() {
  return (
    <Svg viewBox="0 0 460 200">
      <line x1="60" y1="150" x2="420" y2="150" stroke={ink} strokeWidth="1" />
      <line x1="60" y1="30" x2="60" y2="150" stroke={ink} strokeWidth="1" />
      <text x="392" y="166" fill={ink} {...L}>time</text>
      <text x="26" y="34" fill={ink} {...L}>speed</text>

      <path d="M60 150 L150 60 L300 60 L390 150" stroke={ink} strokeWidth="2.5" fill="none" />
      <path d="M60 150 L150 60 L300 60 L390 150 Z" fill={ink} opacity="0.07" />

      <line x1="150" y1="60" x2="150" y2="150" stroke={hair} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="300" y1="60" x2="300" y2="150" stroke={hair} strokeWidth="1" strokeDasharray="3 4" />
      <line x1="60" y1="60" x2="150" y2="60" stroke={measure} strokeWidth="1" strokeDasharray="3 4" />
      <text x="18" y="64" fill={measure} {...L}>v_max</text>

      <text x="76" y="122" fill={signal} {...L}>ACCEL</text>
      <text x="200" y="82" fill={ink} {...L}>CRUISE</text>
      <text x="330" y="122" fill={signal} {...L}>DECEL</text>
      <text x="132" y="180" fill={measure} {...L}>slope limited by a_max</text>
    </Svg>
  );
}

/* ── Pinhole camera ──────────────────────────────────────────────────── */

function Pinhole() {
  return (
    <Svg viewBox="0 0 460 220">
      <circle cx="140" cy="110" r="5" fill={ink} />
      <text x="112" y="138" fill={ink} {...L}>PINHOLE</text>

      <line x1="200" y1="40" x2="200" y2="180" stroke={ink} strokeWidth="2" />
      <text x="150" y="34" fill={ink} {...L}>IMAGE PLANE</text>

      <line x1="140" y1="110" x2="420" y2="110" stroke={measure} strokeWidth="1" strokeDasharray="3 4" />
      <text x="146" y="104" fill={measure} {...L}>optical axis</text>

      {/* one ray through the hole */}
      <path d="M140 110 L400 52" stroke={signal} strokeWidth="2" />
      <circle cx="400" cy="52" r="5" fill={signal} />
      <text x="336" y="42" fill={signal} {...L}>WORLD POINT</text>
      <circle cx="200" cy="97" r="4" fill={signal} />
      <text x="206" y="86" fill={signal} {...L}>pixel</text>

      {/* the ambiguity: any point on the ray gives the same pixel */}
      <circle cx="290" cy="86" r="4" fill="none" stroke={signal} strokeWidth="1.4" strokeDasharray="2 3" />
      <circle cx="345" cy="69" r="4" fill="none" stroke={signal} strokeWidth="1.4" strokeDasharray="2 3" />
      <text x="238" y="168" fill={measure} {...L}>every point on the ray lands on the same pixel</text>
      <text x="238" y="184" fill={measure} {...L}>one camera cannot recover depth</text>

      <line x1="140" y1="110" x2="200" y2="110" stroke={ink} strokeWidth="1" />
      <text x="150" y="126" fill={ink} {...L}>f</text>
    </Svg>
  );
}

/* ── Epipolar geometry ───────────────────────────────────────────────── */

function Epipolar() {
  return (
    <Svg viewBox="0 0 460 220">
      <circle cx="70" cy="150" r="5" fill={ink} />
      <text x="42" y="176" fill={ink} {...L}>CAM 1</text>
      <circle cx="290" cy="170" r="5" fill={ink} />
      <text x="262" y="196" fill={ink} {...L}>CAM 2</text>

      <line x1="70" y1="150" x2="290" y2="170" stroke={measure} strokeWidth="1" strokeDasharray="3 4" />
      <text x="140" y="176" fill={measure} {...L}>baseline</text>

      <circle cx="250" cy="40" r="5" fill={signal} />
      <text x="262" y="36" fill={signal} {...L}>WORLD POINT</text>

      <path d="M70 150 L250 40" stroke={signal} strokeWidth="1.8" />
      <path d="M290 170 L250 40" stroke={signal} strokeWidth="1.8" />

      {/* image planes */}
      <line x1="108" y1="86" x2="152" y2="112" stroke={ink} strokeWidth="2" />
      <line x1="316" y1="104" x2="352" y2="140" stroke={ink} strokeWidth="2" />

      {/* the epipolar line in view 2 */}
      <path d="M318 106 L350 138" stroke={signal} strokeWidth="3.5" opacity="0.35" />
      <text x="330" y="88" fill={signal} {...L}>EPIPOLAR LINE</text>
      <text x="120" y="204" fill={measure} {...L}>the match in view 2 must lie somewhere on that line</text>
    </Svg>
  );
}

/* ── Support polygon and capture point ───────────────────────────────── */

function SupportPolygon() {
  return (
    <Svg viewBox="0 0 460 220">
      <rect x="40" y="30" width="380" height="160" fill="none" stroke={hair} strokeWidth="1" />
      <text x="46" y="22" fill={ink} {...L}>GROUND, SEEN FROM ABOVE</text>

      {/* two feet */}
      <rect x="120" y="70" width="34" height="76" rx="4" fill={ink} opacity="0.15" stroke={ink} strokeWidth="1.5" />
      <rect x="210" y="70" width="34" height="76" rx="4" fill={ink} opacity="0.15" stroke={ink} strokeWidth="1.5" />

      {/* support polygon spanning them */}
      <path d="M120 70 L244 70 L244 146 L120 146 Z" fill={measure} opacity="0.09" />
      <path d="M120 70 L244 70 L244 146 L120 146 Z" fill="none" stroke={measure} strokeWidth="1.4" strokeDasharray="4 4" />
      <text x="120" y="62" fill={measure} {...L}>SUPPORT POLYGON</text>

      <circle cx="182" cy="108" r="5" fill={ink} />
      <text x="150" y="166" fill={ink} {...L}>CoM projection</text>

      {/* pushed: capture point falls outside, so a step is required */}
      <path d="M192 108 L316 108" stroke={signal} strokeWidth="1.6" strokeDasharray="4 4" />
      <path d="M316 108 l-10 -5 l0 10 z" fill={signal} />
      <circle cx="330" cy="108" r="6" fill="none" stroke={signal} strokeWidth="2.5" />
      <text x="286" y="90" fill={signal} {...L}>CAPTURE POINT</text>
      <text x="264" y="172" fill={signal} {...L}>outside the polygon → must step here</text>
    </Svg>
  );
}

/* ── Limit cycle and Poincaré section ────────────────────────────────── */

function LimitCycle() {
  return (
    <Svg viewBox="0 0 460 230">
      <line x1="60" y1="120" x2="410" y2="120" stroke={ink} strokeWidth="1" opacity="0.4" />
      <line x1="230" y1="20" x2="230" y2="210" stroke={ink} strokeWidth="1" opacity="0.4" />
      <text x="386" y="136" fill={ink} {...L}>angle</text>
      <text x="238" y="28" fill={ink} {...L}>angular velocity</text>

      {/* the stable orbit */}
      <ellipse cx="230" cy="120" rx="105" ry="66" fill="none" stroke={ink} strokeWidth="2.5" />
      <text x="286" y="60" fill={ink} {...L}>LIMIT CYCLE</text>

      {/* a nearby trajectory spiralling on */}
      <path
        d="M230 120 C270 120 300 104 306 88 C316 62 280 44 244 50 C196 58 168 96 176 132 C184 168 226 190 268 180"
        fill="none"
        stroke={measure}
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <text x="96" y="196" fill={measure} {...L}>nearby motion converges onto it</text>

      {/* Poincaré section */}
      <line x1="230" y1="46" x2="230" y2="10" stroke={signal} strokeWidth="2.5" />
      <circle cx="230" cy="54" r="5" fill={signal} />
      <text x="240" y="18" fill={signal} {...L}>POINCARÉ SECTION</text>
      <text x="240" y="40" fill={signal} {...L}>record state once per cycle</text>
    </Svg>
  );
}

/* ── PID step response ───────────────────────────────────────────────── */

function PidResponse() {
  return (
    <Svg viewBox="0 0 460 200">
      <line x1="60" y1="160" x2="420" y2="160" stroke={ink} strokeWidth="1" />
      <line x1="60" y1="26" x2="60" y2="160" stroke={ink} strokeWidth="1" />
      <text x="392" y="176" fill={ink} {...L}>time</text>

      <line x1="60" y1="60" x2="420" y2="60" stroke={measure} strokeWidth="1" strokeDasharray="4 4" />
      <text x="16" y="64" fill={measure} {...L}>target</text>

      {/* P only: oscillates */}
      <path
        d="M60 160 C100 160 108 20 140 30 C170 40 176 96 206 88 C236 80 240 46 268 50 C300 54 300 70 330 66 C368 62 380 62 420 61"
        fill="none"
        stroke={ink}
        strokeWidth="1.4"
        opacity="0.4"
      />
      <text x="128" y="24" fill={ink} {...L} opacity="0.6">P ONLY</text>

      {/* PD: damped but offset */}
      <path
        d="M60 160 C104 160 120 84 160 80 C210 74 250 78 420 78"
        fill="none"
        stroke={ink}
        strokeWidth="1.4"
        strokeDasharray="6 4"
      />
      <text x="286" y="94" fill={ink} {...L}>PD — settles short</text>

      {/* PID: reaches target */}
      <path
        d="M60 160 C104 160 122 66 166 62 C220 57 260 60 420 60"
        fill="none"
        stroke={signal}
        strokeWidth="2.5"
      />
      <text x="286" y="46" fill={signal} {...L}>PID — reaches target</text>
    </Svg>
  );
}

/* ── Registry ────────────────────────────────────────────────────────── */

export const figures: Record<
  string,
  { caption: string; Draw: () => React.ReactElement }
> = {
  frames: {
    caption:
      "One cup, two frames, two completely different triples. Neither is wrong — the numbers only mean something once you say which frame they are measured from.",
    Draw: Frames,
  },
  "two-link": {
    caption:
      "A two-link planar arm. Each joint angle is measured from the previous link, not from the ground, which is why the second angle's reference line is drawn along link one.",
    Draw: TwoLink,
  },
  "ik-branches": {
    caption:
      "Both arms reach exactly the same point. Inverse kinematics returns both, and switching between them mid-move throws the elbow across the workspace at speed.",
    Draw: IkBranches,
  },
  singularity: {
    caption:
      "Fully extended, the arm cannot move further outward at any joint speed. Approaching this pose, the joint velocities needed to keep going head for infinity.",
    Draw: Singularity,
  },
  friction: {
    caption:
      "Friction against velocity. The jump at zero is what makes contact hard to simulate: it takes more force to start sliding than to keep sliding, so the curve is discontinuous exactly where the robot changes direction.",
    Draw: Friction,
  },
  cspace: {
    caption:
      "The same scene twice. On the left an arm must sweep around an obstacle; on the right the arm is a single point and the obstacle has become a region it may not enter. The shape has no formula — you can only test whether a point is inside it.",
    Draw: CSpace,
  },
  trapezoid: {
    caption:
      "The standard timing for a joint move: accelerate at the limit, hold top speed, decelerate at the limit. The area under the curve is the distance travelled.",
    Draw: Trapezoid,
  },
  pinhole: {
    caption:
      "Light through a single point onto the image plane. Every world point along the orange ray produces the identical pixel, which is precisely why one camera can report direction but never distance.",
    Draw: Pinhole,
  },
  epipolar: {
    caption:
      "A point seen by two cameras. Its match in the second view cannot be anywhere — it is confined to a line fixed entirely by where the cameras are, regardless of what is in the scene.",
    Draw: Epipolar,
  },
  "support-polygon": {
    caption:
      "Seen from above. While the centre of mass projects inside the dashed polygon the robot is balanced. Pushed hard enough, the capture point lands outside it, and no ankle torque recovers — the robot has to step there.",
    Draw: SupportPolygon,
  },
  "limit-cycle": {
    caption:
      "Walking drawn in phase space. There is no resting point; the stable object is a closed orbit. Recording the state once per cycle at the orange section turns that continuous loop into a step-by-step map you can analyse.",
    Draw: LimitCycle,
  },
  "pid-response": {
    caption:
      "Response to a step command. Proportional alone overshoots and rings, adding derivative damps it but leaves a standing offset, and the integral term is what finally closes that last gap.",
    Draw: PidResponse,
  },
};

export function Figure({ id }: { id: string }) {
  const fig = figures[id];
  if (!fig) return null;

  return (
    <figure className="mt-10 max-w-xl">
      <div className="border border-hair bg-panel px-4 py-5">
        <fig.Draw />
      </div>
      <figcaption className="mt-3 text-[0.85rem] leading-relaxed text-muted">
        {fig.caption}
      </figcaption>
    </figure>
  );
}
