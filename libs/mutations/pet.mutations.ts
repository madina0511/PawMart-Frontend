import { gql } from "@apollo/client";

export const CREATE_PET = gql`
  mutation CreatePet($input: CreatePetInput!) {
    createPet(input: $input) {
      _id
      name
      species
      price
      status
    }
  }
`;

export const UPDATE_PET = gql`
  mutation UpdatePet($id: ID!, $input: UpdatePetInput!) {
    updatePet(id: $id, input: $input) {
      _id
      name
      species
      price
      status
    }
  }
`;

export const DELETE_PET = gql`
  mutation DeletePet($id: ID!) {
    deletePet(id: $id)
  }
`;
