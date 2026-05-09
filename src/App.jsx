import './App.css'
import Typography from '@mui/material/Typography';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Container from '@mui/material/Container';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import { useEffect, useState } from "react"
import axios from "axios";
import moment from "moment"
import "moment/locale/ar";
import { useTranslation } from 'react-i18next';

moment.locale("ar");

const theme = createTheme({
  typography: {
    fontFamily: ["alyamama"]
  }
})

function App() {
  const { t, i18n } = useTranslation();
  const [dateAndTime, setDateAndTime] = useState("");
  const [locale, setLocale] = useState("ar");
  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: null,
    max: null,
    icon: null,
  });

  const direction = locale === "en"? "ltr" : "rtl" ;
  function handelLanguageClick() {
    if (locale === "en") {
      setLocale("ar")
      i18n.changeLanguage("ar")
      moment.locale("ar");
    } else {
      setLocale("en")
      i18n.changeLanguage("en")
      moment.locale("en");
    }
    setDateAndTime(moment().format('LLLL'))
  }

  useEffect(() => {
    i18n.changeLanguage("ar")

    setDateAndTime(moment().format('LLLL'))

    const controller = new AbortController();

    axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=30.03&lon=-31.23&appid=2e67a680d7b9902b33637a035bdc0edc",
      {
        signal: controller.signal,
      }
    )
      .then((response) => {

        const responsTemp = Math.round(
          response.data.main.temp - 272.15
        );
        const min = Math.round(
          response.data.main.temp_min - 272.15
        );
        const max = Math.round(
          response.data.main.temp_max - 272.15
        );
        const description = response.data.weather[0].description;
        const icon = response.data.weather[0].icon;

        setTemp({
          number: responsTemp
          , min, max,
          description,
          icon: `https://openweathermap.org/img/wn/${icon}@2x.png`,
        })

        console.log(response.data);

      })
      .catch((error) => {

        if (axios.isCancel(error)) {
          console.log("Request canceled");
        } else {
          console.error(error);
        }

      });

    return () => {
      controller.abort();
    };

  }, []);

  return (

    <div className="App">
      <ThemeProvider theme={theme}>
        <Container>
          <div style={{
            display: "flex", justfyContent: "center", alignItems: "center", flexDirection: "column"
          }}>
            <div style={{ background: "#3370A9", color: "#fff", padding: "20px", borderRadius: "0px 15px", boxShadow: "0px 11px 1px, rgpa(0,0,0,0.05", width: "50%", }}>
              <div dir={direction}>
                <div style={{ display: "flex", alignItems: "end", justfyContent: "space-between" }} dir={direction} >
                  <Typography variant="h2" style={{ marginRight: "20px" }}>{t("cairo")}  </Typography>
                  <Typography variant="h5" style={{ marginRight: "20px" }}>  {dateAndTime} </Typography>

                </div>
                <hr />

                <div style={{ display: "flex", justifyContent: "space-around" }}>
                  <div>
                    <CloudIcon style={{ fontSize: "200px", color: "#fff" }}></CloudIcon>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justfyContent: "center", alignItems: "center" }}>

                      <img src={temp.icon} />

                      <Typography variant="h1" style={{
                        textAlign: "right"
                      }}
                      >
                        {temp.number}

                      </Typography>


                    </div>

                    <Typography variant="h6" > {t(temp.description)}</Typography>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h5>{t("min")}  : {temp.min} </h5>
                      <h5 style={{ margin: "0px 5px" }}> || </h5>
                      <h5>{t("max")}  :{temp.max}  </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{
              display: "flex",
              width: "50%",
              justifyContent: "start",
              marginTop: "20px"
            }}>
              <Button variant="contained" style={{ color: "#fff" }} onClick={handelLanguageClick}>{locale === "en" ? "Arabic" : "انجليزي"}</Button>
            </div>

          </div>
        </Container>
      </ThemeProvider>

    </div>

  )
}

export default App
