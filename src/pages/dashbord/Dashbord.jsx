import React, { useEffect } from "react";
import { dashbordChart, updateChart } from "../../utils/chart";
import CardItem from "./CardItem";
import Table from "./Table";
import Cards from "./Cards";
import { this_year_orders } from "../../services/order";
import moment from "moment-jalaali";

const Dashbord = () => {
  const labels = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];

  useEffect(() => {
    getDataDashbord();
    return () => updateChart();
  }, []);

  const getDataDashbord = async () => {
    const res = await this_year_orders();
    const data = res.data.data;
    if (res.status === 200) {
      const arrayLabel = [];
      let jmonth = moment().jMonth() + 1;
      for (let i = 0; i < 12; i++) {
        arrayLabel.push({
          pay_at: jmonth,
          pay_amount: "",
          label : labels[jmonth]
        });
        jmonth--;
        if (jmonth < 0) {
          jmonth = 11;
        }
      }

      for (let item of data) {
        const pay_at = moment(item.pay_at).jMonth() + 1;
        const index = arrayLabel.findIndex((item) => item.pay_at === pay_at);
        arrayLabel[index].pay_amount = item.pay_amount;
      }

      arrayLabel.reverse();

      dashbordChart(
        arrayLabel.map((item) => item.label),
        arrayLabel.map((item) => item.pay_amount / 1000000)
      );
    }
  };

  return (
    <div id="dashboard_section" className="dashboard_section main_section">
      <div className="row">
        <Cards />
      </div>

      <div className="row">
        <div className="col-12 col-lg-6">
          <p className="text-center mt-3 text-dark">محصولات رو به اتمام</p>
          <Table />
        </div>
        <div className="col-12 col-lg-6">
          <canvas id="myChart" height="195"></canvas>
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
