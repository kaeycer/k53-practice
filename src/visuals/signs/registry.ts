import type { ComponentType } from 'react';
import type { SignCategory, SignId } from '../../data/types';
import {
  BusLaneSign,
  DerestrictSign,
  FourWayStopSign,
  KeepLeftSign,
  MinSpeedSign,
  NoEntrySign,
  NoHornSign,
  NoLeftTurnSign,
  NoOvertakeSign,
  NoParkSign,
  NoRightTurnSign,
  NoStopSign,
  NoUTurnSign,
  PedestrianOnlySign,
  Speed60Sign,
  StopSign,
  YieldSign,
} from './regulatory';
import {
  AnimalsSign,
  ChevronsSign,
  ChildrenSign,
  CrossroadsSign,
  CurveSign,
  MiniCircleSign,
  RailwaySign,
  RoadNarrowsSign,
  RoadworksSign,
  RobotAheadSign,
  SlipperySign,
  SpeedHumpSign,
  TJunctionSign,
  TempCurveSign,
} from './warning';
import { FreewayStartSign, HospitalSign, OneWaySign, TouristSign } from './guidance';
import { RobotAmberSign, RobotArrowSign } from './signals';
import {
  BrokenLineMarking,
  LaneArrowsMarking,
  PaintedIslandMarking,
  SolidLineMarking,
  StopLineMarking,
  YellowEdgeMarking,
  YieldLineMarking,
  ZebraMarking,
} from './markings';

export interface SignRegistryEntry {
  Component: ComponentType;
  wide?: boolean;
  category: SignCategory;
}

export const SIGN_REGISTRY: Record<SignId, SignRegistryEntry> = {
  // Control
  stop: { Component: StopSign, category: 'control' },
  yield: { Component: YieldSign, category: 'control' },
  fourway: { Component: FourWayStopSign, category: 'control' },
  // Prohibition
  noentry: { Component: NoEntrySign, category: 'prohibition' },
  speed60: { Component: Speed60Sign, category: 'prohibition' },
  nopark: { Component: NoParkSign, category: 'prohibition' },
  nostop: { Component: NoStopSign, category: 'prohibition' },
  nouturn: { Component: NoUTurnSign, category: 'prohibition' },
  noovertake: { Component: NoOvertakeSign, category: 'prohibition' },
  noleft: { Component: NoLeftTurnSign, category: 'prohibition' },
  noright: { Component: NoRightTurnSign, category: 'prohibition' },
  nohorn: { Component: NoHornSign, category: 'prohibition' },
  // Command / Derestriction / Reservation
  keepleft: { Component: KeepLeftSign, category: 'command' },
  minspeed: { Component: MinSpeedSign, category: 'command' },
  pedestrianonly: { Component: PedestrianOnlySign, category: 'command' },
  derestrict: { Component: DerestrictSign, category: 'derestriction' },
  buslane: { Component: BusLaneSign, category: 'reservation' },
  // Warning
  cross: { Component: CrossroadsSign, category: 'warning' },
  tjunc: { Component: TJunctionSign, category: 'warning' },
  curve: { Component: CurveSign, category: 'warning' },
  robotahead: { Component: RobotAheadSign, category: 'warning' },
  children: { Component: ChildrenSign, category: 'warning' },
  railway: { Component: RailwaySign, category: 'warning' },
  chevrons: { Component: ChevronsSign, wide: true, category: 'warning' },
  speedhump: { Component: SpeedHumpSign, category: 'warning' },
  roadnarrows: { Component: RoadNarrowsSign, category: 'warning' },
  minicircle: { Component: MiniCircleSign, category: 'warning' },
  animals: { Component: AnimalsSign, category: 'warning' },
  slippery: { Component: SlipperySign, category: 'warning' },
  // Temporary
  temp: { Component: TempCurveSign, category: 'temporary' },
  roadworks: { Component: RoadworksSign, category: 'temporary' },
  // Guidance
  hospital: { Component: HospitalSign, category: 'guidance' },
  tourist: { Component: TouristSign, wide: true, category: 'guidance' },
  freewaystart: { Component: FreewayStartSign, category: 'guidance' },
  oneway: { Component: OneWaySign, wide: true, category: 'guidance' },
  // Signals
  robotamber: { Component: RobotAmberSign, category: 'signals' },
  robotarrow: { Component: RobotArrowSign, category: 'signals' },
  // Markings
  solid: { Component: SolidLineMarking, wide: true, category: 'markings' },
  broken: { Component: BrokenLineMarking, wide: true, category: 'markings' },
  yellow: { Component: YellowEdgeMarking, wide: true, category: 'markings' },
  zebra: { Component: ZebraMarking, wide: true, category: 'markings' },
  island: { Component: PaintedIslandMarking, wide: true, category: 'markings' },
  stopline: { Component: StopLineMarking, wide: true, category: 'markings' },
  yieldline: { Component: YieldLineMarking, wide: true, category: 'markings' },
  lanearrows: { Component: LaneArrowsMarking, wide: true, category: 'markings' },
};
