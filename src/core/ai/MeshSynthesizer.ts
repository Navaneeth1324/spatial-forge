import { SceneNode, GeometryType, MaterialProperties } from '../types';

export class MeshSynthesizer {
  public static defaultMaterial: MaterialProperties = {
    color: '#94a3b8',
    metalness: 0.2,
    roughness: 0.6,
    transmission: 0,
    clearcoat: 0,
    emission: '#000000',
    emissionIntensity: 0,
    wireframe: false,
  };

  /**
   * Generates a unique ID
   */
  public static genId(prefix: string = 'node'): string {
    return `${prefix}_${Math.random().toString(36).substring(2, 7)}`;
  }

  /**
   * Generates a basic primitive node
   */
  public static createPrimitive(
    type: GeometryType,
    position: [number, number, number] = [0, 0, 0],
    color: string = '#3b82f6'
  ): SceneNode {
    const names: Record<GeometryType, string> = {
      box: 'Cube',
      sphere: 'Sphere',
      cylinder: 'Cylinder',
      cone: 'Cone',
      torus: 'Torus',
      plane: 'Plane',
      capsule: 'Capsule',
      dodecahedron: 'Polyhedron',
      compound: 'Compound_Object',
    };

    return {
      id: this.genId(type),
      name: `${names[type]}_${Math.floor(Math.random() * 100)}`,
      type,
      transform: {
        position,
        rotation: [0, 0, 0],
        scale: [1, 1, 1],
      },
      material: {
        ...this.defaultMaterial,
        color,
        metalness: 0.3,
        roughness: 0.4,
      },
      visible: true,
      locked: false,
    };
  }

  /**
   * Procedural Synthesizer: Generates rich 3D compound models based on natural language prompts
   */
  public static synthesizeFromPrompt(prompt: string): { name: string; description: string; nodes: SceneNode[] } {
    const p = prompt.toLowerCase();

    // 1. Sci-Fi Spaceship / Interceptor
    if (p.includes('ship') || p.includes('space') || p.includes('craft') || p.includes('fighter') || p.includes('jet') || p.includes('plane')) {
      return this.buildSpaceship();
    }

    // 2. Cyberpunk Robot / Mech Walker
    if (p.includes('robot') || p.includes('mech') || p.includes('droid') || p.includes('cyborg') || p.includes('golem')) {
      return this.buildMechRobot();
    }

    // 3. Medieval Castle / Watchtower
    if (p.includes('castle') || p.includes('tower') || p.includes('fort') || p.includes('building') || p.includes('house') || p.includes('temple')) {
      return this.buildCastleTower();
    }

    // 4. Drone / Quadcopter
    if (p.includes('drone') || p.includes('copter') || p.includes('uav') || p.includes('flyer')) {
      return this.buildQuadcopter();
    }

    // 5. Modern Architectural Chair / Furniture
    if (p.includes('chair') || p.includes('furniture') || p.includes('table') || p.includes('desk') || p.includes('sofa')) {
      return this.buildModernChair();
    }

    // 6. Generic / Abstract Kinetic Sculpture
    return this.buildKineticSculpture(prompt);
  }

  /**
   * Compound Model 1: Sci-Fi Spaceship
   */
  private static buildSpaceship(): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Main Fuselage
      {
        id: this.genId('fuselage'),
        name: 'Main_Fuselage',
        type: 'cone',
        params: { radius: 0.8, height: 3.5, radialSegments: 4 },
        transform: { position: [0, 0.5, 0], rotation: [Math.PI / 2, Math.PI / 4, 0], scale: [1, 1, 0.6] },
        material: { ...this.defaultMaterial, color: '#1e293b', metalness: 0.9, roughness: 0.2 },
        visible: true,
        locked: false,
      },
      // Cockpit Canopy (Glass)
      {
        id: this.genId('cockpit'),
        name: 'Cockpit_Canopy',
        type: 'sphere',
        transform: { position: [0, 0.75, 0.3], rotation: [0, 0, 0], scale: [0.45, 0.3, 1.0] },
        material: { ...this.defaultMaterial, color: '#00f0ff', metalness: 0.1, roughness: 0.05, transmission: 0.8, emission: '#00f0ff', emissionIntensity: 0.4 },
        visible: true,
        locked: false,
      },
      // Left Wing
      {
        id: this.genId('wing_l'),
        name: 'Wing_Left',
        type: 'box',
        transform: { position: [-1.6, 0.4, -0.4], rotation: [0, -0.2, 0.1], scale: [2.2, 0.08, 1.4] },
        material: { ...this.defaultMaterial, color: '#334155', metalness: 0.8, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Right Wing
      {
        id: this.genId('wing_r'),
        name: 'Wing_Right',
        type: 'box',
        transform: { position: [1.6, 0.4, -0.4], rotation: [0, 0.2, -0.1], scale: [2.2, 0.08, 1.4] },
        material: { ...this.defaultMaterial, color: '#334155', metalness: 0.8, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Left Thruster Engine
      {
        id: this.genId('engine_l'),
        name: 'Thruster_Left',
        type: 'cylinder',
        transform: { position: [-0.9, 0.5, -1.6], rotation: [Math.PI / 2, 0, 0], scale: [0.35, 1.2, 0.35] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.95, roughness: 0.1 },
        visible: true,
        locked: false,
      },
      // Right Thruster Engine
      {
        id: this.genId('engine_r'),
        name: 'Thruster_Right',
        type: 'cylinder',
        transform: { position: [0.9, 0.5, -1.6], rotation: [Math.PI / 2, 0, 0], scale: [0.35, 1.2, 0.35] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.95, roughness: 0.1 },
        visible: true,
        locked: false,
      },
      // Plasma Glow Exhaust Left
      {
        id: this.genId('exhaust_l'),
        name: 'Plasma_Glow_L',
        type: 'cone',
        transform: { position: [-0.9, 0.5, -2.4], rotation: [-Math.PI / 2, 0, 0], scale: [0.25, 0.7, 0.25] },
        material: { ...this.defaultMaterial, color: '#00f0ff', emission: '#00f0ff', emissionIntensity: 3.5, metalness: 0.1, roughness: 0.1 },
        visible: true,
        locked: false,
      },
      // Plasma Glow Exhaust Right
      {
        id: this.genId('exhaust_r'),
        name: 'Plasma_Glow_R',
        type: 'cone',
        transform: { position: [0.9, 0.5, -2.4], rotation: [-Math.PI / 2, 0, 0], scale: [0.25, 0.7, 0.25] },
        material: { ...this.defaultMaterial, color: '#00f0ff', emission: '#00f0ff', emissionIntensity: 3.5, metalness: 0.1, roughness: 0.1 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'SciFi_Interceptor_Ship',
      description: 'Aerodynamic deep-space interceptor with dual plasma propulsion engines, swept wings, and holographic canopy.',
      nodes,
    };
  }

  /**
   * Compound Model 2: Cyberpunk Mech Robot
   */
  private static buildMechRobot(): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Torso
      {
        id: this.genId('torso'),
        name: 'Mech_Torso',
        type: 'box',
        transform: { position: [0, 2.0, 0], rotation: [0, 0, 0], scale: [1.4, 1.2, 0.9] },
        material: { ...this.defaultMaterial, color: '#1e293b', metalness: 0.85, roughness: 0.25 },
        visible: true,
        locked: false,
      },
      // Glowing Core Reactor
      {
        id: this.genId('core'),
        name: 'Reactor_Core',
        type: 'sphere',
        transform: { position: [0, 2.0, 0.46], rotation: [0, 0, 0], scale: [0.35, 0.35, 0.2] },
        material: { ...this.defaultMaterial, color: '#ff0055', emission: '#ff0055', emissionIntensity: 4.0, metalness: 0.1, roughness: 0.1 },
        visible: true,
        locked: false,
      },
      // Head / Sensor Visor
      {
        id: this.genId('head'),
        name: 'Sensor_Head',
        type: 'dodecahedron',
        transform: { position: [0, 2.9, 0.1], rotation: [0, 0, 0], scale: [0.45, 0.45, 0.45] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.9, roughness: 0.15 },
        visible: true,
        locked: false,
      },
      // Left Shoulder Armor
      {
        id: this.genId('shoulder_l'),
        name: 'Shoulder_Left',
        type: 'sphere',
        transform: { position: [-1.1, 2.4, 0], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
        material: { ...this.defaultMaterial, color: '#f59e0b', metalness: 0.7, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Right Shoulder Armor
      {
        id: this.genId('shoulder_r'),
        name: 'Shoulder_Right',
        type: 'sphere',
        transform: { position: [1.1, 2.4, 0], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
        material: { ...this.defaultMaterial, color: '#f59e0b', metalness: 0.7, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Left Arm Cannon
      {
        id: this.genId('cannon_l'),
        name: 'Heavy_Cannon_L',
        type: 'cylinder',
        transform: { position: [-1.3, 1.4, 0.4], rotation: [Math.PI / 2, 0, 0], scale: [0.25, 1.4, 0.25] },
        material: { ...this.defaultMaterial, color: '#334155', metalness: 0.95, roughness: 0.2 },
        visible: true,
        locked: false,
      },
      // Left Leg
      {
        id: this.genId('leg_l'),
        name: 'Hydraulic_Leg_L',
        type: 'cylinder',
        transform: { position: [-0.6, 0.7, 0], rotation: [0, 0, -0.1], scale: [0.3, 1.4, 0.3] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.9, roughness: 0.2 },
        visible: true,
        locked: false,
      },
      // Right Leg
      {
        id: this.genId('leg_r'),
        name: 'Hydraulic_Leg_R',
        type: 'cylinder',
        transform: { position: [0.6, 0.7, 0], rotation: [0, 0, 0.1], scale: [0.3, 1.4, 0.3] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.9, roughness: 0.2 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'Cybernetic_Mech_Titan',
      description: 'Armored bipedal walker equipped with heavy hydraulic limbs, thermal reactor core, and reinforced plating.',
      nodes,
    };
  }

  /**
   * Compound Model 3: Medieval Castle Tower
   */
  private static buildCastleTower(): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Main Stone Turret
      {
        id: this.genId('tower_base'),
        name: 'Stone_Tower_Base',
        type: 'cylinder',
        transform: { position: [0, 1.8, 0], rotation: [0, 0, 0], scale: [1.2, 3.6, 1.2] },
        material: { ...this.defaultMaterial, color: '#64748b', metalness: 0.1, roughness: 0.9 },
        visible: true,
        locked: false,
      },
      // Upper Wooden Battlements
      {
        id: this.genId('battlements'),
        name: 'Upper_Platform',
        type: 'cylinder',
        transform: { position: [0, 3.7, 0], rotation: [0, 0, 0], scale: [1.5, 0.5, 1.5] },
        material: { ...this.defaultMaterial, color: '#854d0e', metalness: 0.05, roughness: 0.8 },
        visible: true,
        locked: false,
      },
      // Conical Roof
      {
        id: this.genId('roof'),
        name: 'Conical_Tile_Roof',
        type: 'cone',
        transform: { position: [0, 4.8, 0], rotation: [0, 0, 0], scale: [1.6, 1.8, 1.6] },
        material: { ...this.defaultMaterial, color: '#991b1b', metalness: 0.1, roughness: 0.7 },
        visible: true,
        locked: false,
      },
      // Spire & Golden Flag
      {
        id: this.genId('spire'),
        name: 'Tower_Spire',
        type: 'cylinder',
        transform: { position: [0, 6.0, 0], rotation: [0, 0, 0], scale: [0.06, 1.0, 0.06] },
        material: { ...this.defaultMaterial, color: '#ffd166', metalness: 0.95, roughness: 0.1 },
        visible: true,
        locked: false,
      },
      // Flag Banner
      {
        id: this.genId('flag'),
        name: 'Kingdom_Flag',
        type: 'plane',
        transform: { position: [0.35, 6.2, 0], rotation: [0, 0, 0], scale: [0.7, 0.4, 1] },
        material: { ...this.defaultMaterial, color: '#dc2626', metalness: 0.1, roughness: 0.8 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'Medieval_Watchtower',
      description: 'Solid stone fortress tower with timber battlements, conical tile canopy, and golden banner spire.',
      nodes,
    };
  }

  /**
   * Compound Model 4: Quadcopter Drone
   */
  private static buildQuadcopter(): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Central Avionics Pod
      {
        id: this.genId('drone_body'),
        name: 'Avionics_Chassis',
        type: 'cylinder',
        transform: { position: [0, 0.4, 0], rotation: [0, 0, 0], scale: [0.8, 0.35, 0.8] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.9, roughness: 0.2 },
        visible: true,
        locked: false,
      },
      // Gimbal 4K Camera
      {
        id: this.genId('camera'),
        name: 'Optical_Gimbal',
        type: 'sphere',
        transform: { position: [0, 0.15, 0.45], rotation: [0, 0, 0], scale: [0.25, 0.25, 0.25] },
        material: { ...this.defaultMaterial, color: '#00f0ff', metalness: 0.8, roughness: 0.1, emission: '#00f0ff', emissionIntensity: 0.6 },
        visible: true,
        locked: false,
      },
      // Rotor Arm 1 (Front-Left)
      {
        id: this.genId('arm_fl'),
        name: 'Carbon_Arm_FL',
        type: 'cylinder',
        transform: { position: [-1.2, 0.4, 1.2], rotation: [0, 0, Math.PI / 2], scale: [0.08, 2.0, 0.08] },
        material: { ...this.defaultMaterial, color: '#334155', metalness: 0.6, roughness: 0.4 },
        visible: true,
        locked: false,
      },
      // Rotor Arm 2 (Front-Right)
      {
        id: this.genId('arm_fr'),
        name: 'Carbon_Arm_FR',
        type: 'cylinder',
        transform: { position: [1.2, 0.4, 1.2], rotation: [0, 0, Math.PI / 2], scale: [0.08, 2.0, 0.08] },
        material: { ...this.defaultMaterial, color: '#334155', metalness: 0.6, roughness: 0.4 },
        visible: true,
        locked: false,
      },
      // Propeller Motor 1
      {
        id: this.genId('motor_1'),
        name: 'Rotor_Prop_FL',
        type: 'torus',
        transform: { position: [-1.8, 0.5, 1.8], rotation: [Math.PI / 2, 0, 0], scale: [0.7, 0.7, 0.08] },
        material: { ...this.defaultMaterial, color: '#00ff88', emission: '#00ff88', emissionIntensity: 1.5, metalness: 0.5, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Propeller Motor 2
      {
        id: this.genId('motor_2'),
        name: 'Rotor_Prop_FR',
        type: 'torus',
        transform: { position: [1.8, 0.5, 1.8], rotation: [Math.PI / 2, 0, 0], scale: [0.7, 0.7, 0.08] },
        material: { ...this.defaultMaterial, color: '#00ff88', emission: '#00ff88', emissionIntensity: 1.5, metalness: 0.5, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Propeller Motor 3
      {
        id: this.genId('motor_3'),
        name: 'Rotor_Prop_BL',
        type: 'torus',
        transform: { position: [-1.8, 0.5, -1.8], rotation: [Math.PI / 2, 0, 0], scale: [0.7, 0.7, 0.08] },
        material: { ...this.defaultMaterial, color: '#00ff88', emission: '#00ff88', emissionIntensity: 1.5, metalness: 0.5, roughness: 0.3 },
        visible: true,
        locked: false,
      },
      // Propeller Motor 4
      {
        id: this.genId('motor_4'),
        name: 'Rotor_Prop_BR',
        type: 'torus',
        transform: { position: [1.8, 0.5, -1.8], rotation: [Math.PI / 2, 0, 0], scale: [0.7, 0.7, 0.08] },
        material: { ...this.defaultMaterial, color: '#00ff88', emission: '#00ff88', emissionIntensity: 1.5, metalness: 0.5, roughness: 0.3 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'Autonomous_Quadcopter',
      description: 'High-speed carbon-fiber drone with four brushless propulsion rings and 3-axis optical gimbal.',
      nodes,
    };
  }

  /**
   * Compound Model 5: Modern Architectural Chair
   */
  private static buildModernChair(): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Seat Cushion
      {
        id: this.genId('seat'),
        name: 'Leather_Seat',
        type: 'box',
        transform: { position: [0, 1.0, 0], rotation: [-0.05, 0, 0], scale: [1.4, 0.2, 1.3] },
        material: { ...this.defaultMaterial, color: '#1c1917', metalness: 0.1, roughness: 0.6 },
        visible: true,
        locked: false,
      },
      // Curved Backrest
      {
        id: this.genId('backrest'),
        name: 'Curved_Backrest',
        type: 'box',
        transform: { position: [0, 1.8, -0.6], rotation: [0.15, 0, 0], scale: [1.4, 1.3, 0.15] },
        material: { ...this.defaultMaterial, color: '#78350f', metalness: 0.05, roughness: 0.5 },
        visible: true,
        locked: false,
      },
      // Center Stem
      {
        id: this.genId('stem'),
        name: 'Chrome_Stem',
        type: 'cylinder',
        transform: { position: [0, 0.5, 0], rotation: [0, 0, 0], scale: [0.1, 0.9, 0.1] },
        material: { ...this.defaultMaterial, color: '#e2e8f0', metalness: 0.95, roughness: 0.05 },
        visible: true,
        locked: false,
      },
      // Spider Base Leg 1
      {
        id: this.genId('leg_1'),
        name: 'Star_Leg_1',
        type: 'cylinder',
        transform: { position: [0.45, 0.08, 0.45], rotation: [0.3, 0.78, 1.57], scale: [0.05, 1.1, 0.05] },
        material: { ...this.defaultMaterial, color: '#e2e8f0', metalness: 0.95, roughness: 0.05 },
        visible: true,
        locked: false,
      },
      // Spider Base Leg 2
      {
        id: this.genId('leg_2'),
        name: 'Star_Leg_2',
        type: 'cylinder',
        transform: { position: [-0.45, 0.08, 0.45], rotation: [0.3, -0.78, 1.57], scale: [0.05, 1.1, 0.05] },
        material: { ...this.defaultMaterial, color: '#e2e8f0', metalness: 0.95, roughness: 0.05 },
        visible: true,
        locked: false,
      },
      // Spider Base Leg 3
      {
        id: this.genId('leg_3'),
        name: 'Star_Leg_3',
        type: 'cylinder',
        transform: { position: [0, 0.08, -0.6], rotation: [-0.3, 0, 1.57], scale: [0.05, 1.1, 0.05] },
        material: { ...this.defaultMaterial, color: '#e2e8f0', metalness: 0.95, roughness: 0.05 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'Modern_Lounge_Chair',
      description: 'Mid-century modern ergonomic chair with curved walnut veneer, leather upholstery, and polished aluminum star base.',
      nodes,
    };
  }

  /**
   * Compound Model 6: Kinetic Abstract Sculpture
   */
  private static buildKineticSculpture(prompt: string): { name: string; description: string; nodes: SceneNode[] } {
    const nodes: SceneNode[] = [
      // Central Floating Orb
      {
        id: this.genId('orb'),
        name: 'Singularity_Orb',
        type: 'sphere',
        transform: { position: [0, 1.5, 0], rotation: [0, 0, 0], scale: [0.8, 0.8, 0.8] },
        material: { ...this.defaultMaterial, color: '#ffd166', metalness: 0.95, roughness: 0.1, emission: '#ffd166', emissionIntensity: 1.2 },
        visible: true,
        locked: false,
      },
      // Outer Gimbal Ring X
      {
        id: this.genId('ring_x'),
        name: 'Orbital_Ring_X',
        type: 'torus',
        transform: { position: [0, 1.5, 0], rotation: [0.6, 0.3, 0], scale: [1.8, 1.8, 0.08] },
        material: { ...this.defaultMaterial, color: '#00f0ff', metalness: 0.9, roughness: 0.15, emission: '#00f0ff', emissionIntensity: 0.8 },
        visible: true,
        locked: false,
      },
      // Outer Gimbal Ring Y
      {
        id: this.genId('ring_y'),
        name: 'Orbital_Ring_Y',
        type: 'torus',
        transform: { position: [0, 1.5, 0], rotation: [-0.6, 0.8, 0], scale: [2.2, 2.2, 0.08] },
        material: { ...this.defaultMaterial, color: '#9d4edd', metalness: 0.9, roughness: 0.15, emission: '#9d4edd', emissionIntensity: 0.8 },
        visible: true,
        locked: false,
      },
      // Heavy Monolith Base
      {
        id: this.genId('base'),
        name: 'Monolith_Plinth',
        type: 'box',
        transform: { position: [0, 0.2, 0], rotation: [0, 0, 0], scale: [2.5, 0.4, 2.5] },
        material: { ...this.defaultMaterial, color: '#0f172a', metalness: 0.7, roughness: 0.3 },
        visible: true,
        locked: false,
      },
    ];

    return {
      name: 'Kinetic_Orbital_Sculpture',
      description: `Generative parametric kinetic structure responding to prompt: "${prompt}".`,
      nodes,
    };
  }
}
