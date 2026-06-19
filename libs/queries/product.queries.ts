import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query Products {
    products {
      _id
      name
      description
      category
      petType
      price
      stock
      images
      brand
      tags
      rating
      reviewCount
    }
  }
`;

export const GET_PRODUCT = gql`
  query Product($id: ID!) {
    product(id: $id) {
      _id
      name
      description
      category
      petType
      price
      stock
      images
      brand
      tags
      rating
      reviewCount
    }
  }
`;

export const GET_PRODUCTS_BY_CATEGORY = gql`
  query ProductsByCategory($category: String!) {
    productsByCategory(category: $category) {
      _id
      name
      price
      images
      category
      rating
      reviewCount
    }
  }
`;

export const GET_PRODUCTS_BY_PET_TYPE = gql`
  query ProductsByPetType($petType: String!) {
    productsByPetType(petType: $petType) {
      _id
      name
      price
      images
      category
      petType
      rating
    }
  }
`;

export const SEARCH_PRODUCTS = gql`
  query SearchProducts($query: String!) {
    searchProducts(query: $query) {
      _id
      name
      price
      images
      category
      rating
    }
  }
`;
