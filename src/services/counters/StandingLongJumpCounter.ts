import { StandingLongJumpCounter as SharedJudge, toLongJumpPose } from '@ai-sport/core';
import type { JumpMatCalibration, JumpContactObservation } from '@ai-sport/core';
import type { Pose } from '../../types';
import { ExerciseCounter } from '../ExerciseCounter';

/** Normalized camera adapter. Uses the same jump judge as Mobile. */
export class StandingLongJumpCounter extends ExerciseCounter {
  private readonly judge = new SharedJudge();

  constructor() {
    super();
    this.judge.setFrameInterval(this.frameIntervalMs);
  }
  setFrameInterval(ms: number): void {
    super.setFrameInterval(ms);
    this.judge.setFrameInterval(this.frameIntervalMs);
  }
  processFrame(pose: Pose, contacts: JumpContactObservation[] = []): void {
    this.judge.processFrame(toLongJumpPose(pose, 'normalized'), contacts);
    this.count = this.judge.getCount();
    this.lastState = this.judge.getPhase();
  }
  reset(): void {
    super.reset();
    this.judge.reset();
    this.judge.setFrameInterval(this.frameIntervalMs);
  }
  setUserHeight(cm: number): void {
    this.judge.setUserHeight(cm);
  }
  getUserHeight(): number {
    return this.judge.getUserHeight();
  }
  getDistance(): number {
    return this.judge.getDistance();
  }
  getResultValue(): number {
    return this.getDistance();
  }
  getResultUnit(): string {
    return 'cm';
  }
  getRate(): number {
    return 0;
  }
  getPhase(): string {
    return this.judge.getPhase();
  }
  isCalibrated(): boolean {
    return this.judge.isCalibrated();
  }
  getCalibrationInfo() {
    return this.judge.getCalibrationInfo();
  }
  getMeasurementMode(): string {
    return this.judge.getMeasurementMode();
  }
  needsReview(): boolean {
    return this.judge.needsReview();
  }
  setMatCalibration(calibration: JumpMatCalibration): void {
    this.judge.setMatCalibration(calibration);
  }
  clearMatCalibration(): void {
    this.judge.clearMatCalibration();
  }
  getFeedback() {
    return this.judge.getFeedback();
  }
}
