export type CharacterId =
  | "mohan_ji"
  | "kamala_devi"
  | "son_1"
  | "son_2"
  | "son_3"
  | "son_4"
  | "son_5"
  | "bahu_1"
  | "bahu_2"
  | "bahu_3"
  | "bahu_4"
  | "bahu_5"
  | "contractor"
  | "client_boss"
  | "neighbor_1"
  | "neighbor_2"
  | "city_madam"
  | "seema";

export type OutfitVariant =
  | "vaidya_vest"
  | "saree_purple_cardigan"
  | "sweater_red_cream"
  | "sweater_cyan"
  | "sweater_purple"
  | "sweater_green_yellow"
  | "bahu_lime_cardigan"
  | "bahu_blue_cardigan"
  | "bahu_violet_cardigan"
  | "contractor_vest"
  | "client_coat"
  | "neighbor_shawl"
  | "madam_tan_coat"
  | "seema_pink_cardigan";

export type PostureMode =
  | "standing"
  | "sitting_cross_legged"
  | "walking_left"
  | "walking_right"
  | "carrying_basket"
  | "holding_phone"
  | "reading_book"
  | "mixing_bowl"
  | "distressed_head_hold";

export type HandGesture =
  | "none"
  | "point_forward"
  | "open_palm_explain"
  | "raise_hand_emphasize"
  | "offer_item";

export type FacialExpression =
  | "neutral"
  | "concerned"
  | "determined"
  | "distressed"
  | "surprised"
  | "pleased";

export type CameraMotionType =
  | "static"
  | "slow_zoom_in"
  | "slow_zoom_out"
  | "pan_left"
  | "pan_right";

export type BackgroundId =
  | "ayurvedic_shop"
  | "village_road_clinic"
  | "modest_room"
  | "courtyard_mat"
  | "village_path_trees"
  | "construction_site"
  | "market_stall"
  | "city_bedroom";

export interface CharacterPlacement {
  id: CharacterId;
  name: string;
  outfit: OutfitVariant;
  posture: PostureMode;
  expression: FacialExpression;
  gesture: HandGesture;
  /** Normalized horizontal position in 1920px frame (0 to 1) */
  x: number;
  /** Normalized baseline height from bottom in 1080px frame (0 to 1) */
  bottomRatio: number;
  scale?: number;
  facing?: "left" | "right";
  isSpeaking?: boolean;
  /** Optional relative start/end within the scene (0 to 1) for active motion */
  actionStartRatio?: number;
  actionEndRatio?: number;
}

export interface PropPlacement {
  id: string;
  kind:
    | "medicine_jars"
    | "rent_notice"
    | "phone"
    | "old_book"
    | "clay_pot"
    | "brick_basket"
    | "cash_bundle";
  x: number;
  bottomRatio: number;
  scale?: number;
  visibleFromRatio?: number;
  visibleToRatio?: number;
}

export interface CameraKeyframeSpec {
  motion: CameraMotionType;
  startScale: number;
  endScale: number;
  startPanX: number;
  endPanX: number;
  startPanY: number;
  endPanY: number;
}

export interface AnimationScene {
  id: string;
  section: 1 | 2 | 3;
  startFrame: number;
  endFrame: number;
  locationLabel: string;
  background: BackgroundId;
  speaker: string;
  subtitle: string;
  characters: CharacterPlacement[];
  props: PropPlacement[];
  camera: CameraKeyframeSpec;
}
