export type ParticipantLocation = {
  lat: number;
  lng: number;
  accuracy: number;
  recordedAt: Date;
};

export type PublicParticipantLocation = ParticipantLocation & {
  userId: string;
};
