export interface Workshop {
  name: string;
  address: string;
  phone: string;
}

export interface GroundingSource {
    uri: string;
    title: string;
}

export interface CarSpecs {
    horsepower: string;
    torque: string;
    weight: string;
    engineSize: string;
}

export interface CarInfoResult {
    imageUrls: string[];
    specs: CarSpecs;
}