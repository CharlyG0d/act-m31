import styled from "styled-components";

const RemoveButton = styled.button`
  background: #fbca1f;
  color: #000000;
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

const ArticleCart = styled.article`
display: flex;
flex-direction: column;
align-items: center;
gap: 20px 0;
background-color: #f3f3f3;
`;

const TitleCart = styled.h2`
font-size: 25px;
font-weight: 900;
color: #0f0f0f;

`;

const CardCart = styled.section`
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

const CartProductImg = styled.img`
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
const CartProductName = styled.h2`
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
const CartPriceProduct = styled.span`
  color: #020000;
  font-size: 18px;
  font-weight: bold;
  margin: 5px 0 5px 0;
  padding: 5px 10px;
  background-color: #f8f9fa;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;
const CartTotal = styled.article`
  max-width: 320px;
  padding: 1rem;
  background-color: #578de5;
  border-radius: 10px;
  box-shadow: 20px 20px 30px rgba(0, 0, 0, .05);

`;
const CartTotalPrice = styled.h3`
  color: #000000;
  font-size: 1.75em;
  font-weight: bold;
  text-align: center;

`;




export { 
        RemoveButton,
        ArticleCart,
        TitleCart,
        CardCart,
        CartProductName,
        CartPriceProduct,
        CartProductImg,
        CartTotal,
        CartTotalPrice,


}