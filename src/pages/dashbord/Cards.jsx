import React, { useEffect } from "react";
import CardItem from "./CardItem";
import { orders_statistics } from "../../services/order";
import SpinerLoader from "../../components/SpinerLoader";

const Cards = () => {
  let cardsInfo = [
    {
      currentValue: "",
      title: "سبد خرید امروز",
      small: "سبد های خرید مانده امروز",
      icon: "fas fa-shopping-basket",
      lastWeekValue: "",
      lastMonthValue: "",
    },
    {
      currentValue: "",
      title: "سفارشات مانده امروز",
      small: "سفارشات معلق و فاقد پرداختی",
      icon: "fas fa-dolly",
      lastWeekValue: "",
      lastMonthValue: "",
    },
    {
      currentValue: "",
      title: "سفارشات امروز",
      small: "سفارشات کامل و دارای پرداختی",
      icon: "fas fa-luggage-cart",
      lastWeekValue: "",
      lastMonthValue: "",
    },
    {
      currentValue: "",
      title: "درآمد امروز",
      small: "جمع مبالغ پرداختی (تومان)",
      icon: "fas fa-money-check-alt",
      lastWeekValue: "",
      lastMonthValue: "",
    },
  ];

  const [data, setData] = React.useState([]);
  const [cardInfo, setCardInfo] = React.useState(cardsInfo);
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    for (let index in cardsInfo) {
      cardsInfo[index].currentValue = data[index]?.today;
      cardsInfo[index].lastWeekValue = data[index]?.thisWeek;
      cardsInfo[index].lastMonthValue = data[index]?.thisMonth;
    }
    setCardInfo(cardsInfo);
  }, [data]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    setLoading(true);
    let items = [];
    const res = await orders_statistics();
    if (res.status === 200) {
      setLoading(false);
      for (let index in res.data.data) {
        items.push(res.data.data[index]);
      }
      setData(items);
    }
  };

  return loading ? (
    <SpinerLoader small={true} />
  ) : (
    cardInfo.map((item, index) => <CardItem key={index} {...item} />)
  );
};

export default Cards;
