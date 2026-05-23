interface Car {
  model: "bmw"; 
  dynamic_1: boolean;
  tuple: [number, number];
  optionalFeature?: string;
}

type PickDynamic1 = Pick<Car, "dynamic_1">;
type OmitTuple = Omit<Car, "tuple">;
type AllRequired = Required<Car>;
type UpperModel = Uppercase<Car["model"]>; 
type PartialCar = Partial<Car>;


const car: Car = {
  model: "bmw",
  dynamic_1: true,
  tuple: [10, 20],
  optionalFeature: "M-Package"
};

const dynamicOnly: PickDynamic1 = {
  dynamic_1: car.dynamic_1 
};

const withoutTuple: OmitTuple = {
  model: "bmw",
  dynamic_1: true,       
  optionalFeature: "sunroof"  
};

const partial: PartialCar = {
  model: "bmw"
};

const upperModel: UpperModel = "BMW";