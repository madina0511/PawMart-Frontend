import { gql } from "@apollo/client";

export const GET_PETS = gql`
  query Pets {
    pets {
      _id
      name
      species
      breed
      age
      price
      images
      status
      color
      vaccinated
    }
  }
`;

export const GET_PET = gql`
  query Pet($id: ID!) {
    pet(id: $id) {
      _id
      name
      species
      breed
      age
      weight
      price
      images
      description
      status
      color
      vaccinated
      neutered
    }
  }
`;
