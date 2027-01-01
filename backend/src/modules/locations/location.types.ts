export type ParticipantLocation = {
  lat: number;
  lng: number;
  accuracy: number;
  recordedAt: Date;
};

export type ParticipantLocationWithUserId = ParticipantLocation & {
  userId: string;
};

export type PublicParticipantLocation = ParticipantLocation & {
  userId: string;
};
