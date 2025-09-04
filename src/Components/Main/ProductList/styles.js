import styled from "styled-components";

const AddCartButton = styled.button`
  background: #FF0000;
  color: #f5f5f5;
  font-family: inherit;
  margin: 10px 0;
  padding: 8px 16px;
  font-weight: 900;
  font-size: 12px;
  border: 3px solid black;
  border-radius: 6px;
  box-shadow: 1.5px 1.5px;
  cursor: pointer;
  min-width: 150px;
  max-width: 100%;
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    transform: translate(-0.04em, -0.04em);
    box-shadow: 0.12em 0.12em;
  }
  &:active {
    transform: translate(0.05em, 0.05em);
    box-shadow: 0.05em 0.05em;
  }
`;

const ProductArticle = styled.article`
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: center;
  gap: 35px;
  padding: 20px;
`;

const ProductCard = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #6495ed;
  width: 280px;
  min-height: 350px;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const ProductName = styled.p`
  color: #020101;
  margin: 15px 0 5px 0;
  font-size: 16px;
  text-align: center;
  font-weight: bold;
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ProductPrice = styled.span`
  color: #020000;
  font-size: 22px;
  font-weight: bold;
  margin: 5px 0 15px 0;
  padding: 5px 10px;
  background-color: #f8f9fa;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  &::before {
    content: "$";
    font-size: 0.9em;
    margin-right: 2px;
  }
  
  &::after {
    content: " USD";
    font-size: 0.7em;
    color: #6c757d;
    margin-left: 3px;
  }
`;

const ProductImg = styled.img`
  width: 100%;
  max-width: 180px;
  height: 180px;
  object-fit: contain;
  cursor: pointer;
  border-radius: 8px;
  background: white;
  padding: 10px;
  box-sizing: border-box;

  &:hover {
    transform: scale(1.05);
    transition: transform 0.2s ease;
  }
`;

export { 
  AddCartButton,
  ProductArticle,
  ProductCard,
  ProductName,
  ProductPrice,
  ProductImg,
};