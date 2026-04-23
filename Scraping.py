from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import pandas as pd
import time
import re
driver = webdriver.Chrome()
wait = WebDriverWait(driver, 10)
driver.get("https://www.cardekho.com/used-suv+cars+in+hyderabad")
data_list = []
page = 1
while True:
    print(f"\n📄 PAGE {page}")
    last_height = driver.execute_script("return document.body.scrollHeight")
    while True:
        driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
        time.sleep(2)
        new_height = driver.execute_script("return document.body.scrollHeight")
        if new_height == last_height:
            break
        last_height = new_height
    print("✅ Fully loaded page")
    cars = driver.find_elements(By.XPATH, "//div[contains(@id,'carList')]")
    page_data = []
    for car in cars:
        try:
            name = car.find_element(By.XPATH, ".//h3").text
            brand = name.split()[0]
            try:
                price = car.find_element(By.XPATH, ".//*[contains(text(),'₹')]").text
                price = re.sub(r"[₹,]", "", price)
            except:
                price = ""
            link = car.find_element(By.XPATH, ".//a[contains(@href,'used-car-details')]").get_attribute("href")
            page_data.append({
                "Car Name": name,
                "Brand": brand,
                "Price": price,
                "Link": link
            })
        except:
            continue
    print("Cars to process:", len(page_data))
    for car in page_data:
        try:
            driver.get(car["Link"])
            wait.until(EC.presence_of_element_located((By.XPATH, "//h1")))
            data = car.copy()
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(1)
            overview = driver.find_elements(By.XPATH, "//*[@id='vdpCard-carOverview']//li")
            for o in overview:
                txt = o.text.lower()
                if "km" in txt:
                    data["Kms Driven"] = o.text
                elif "fuel" in txt:
                    data["Fuel Type"] = o.text
                elif "seat" in txt:
                    data["Seats"] = o.text
                elif "engine" in txt:
                    data["Engine Displacement"] = o.text
            specs = driver.find_elements(By.XPATH, "//*[@id='vdpCard-carFeatures']//li")
            for s in specs:
                txt = s.text.lower()
                if "registration year" in txt:
                    data["Registration Year"] = s.text.split(":")[-1]
                elif "manufacturing year" in txt:
                    data["Year of Manufacture"] = s.text.split(":")[-1]
                elif "engine" in txt and "cc" in txt:
                    data["Engine"] = s.text.split(":")[-1]
                elif "power" in txt:
                    data["Power"] = s.text.split(":")[-1]
                elif "mileage" in txt:
                    data["Mileage"] = s.text.split(":")[-1]
            data_list.append(data)
            print("✅", data["Car Name"], "| ₹", data["Price"])
            driver.back()
            wait.until(EC.presence_of_all_elements_located((By.XPATH, "//div[contains(@id,'carList')]")))
        except Exception as e:
            print("❌ Skipped:", e)
            driver.back()
    try:
        next_btn = driver.find_element(By.XPATH, "//a[contains(@title,'Next')]")
        driver.execute_script("arguments[0].click();", next_btn)
        page += 1
    except:
        print("🚫 No more pages")
        break
df = pd.DataFrame(data_list)
df.drop_duplicates(inplace=True)
df.to_csv("FINAL_FIXED.csv", index=False)
print("\n🎉 DONE:", len(df))
driver.quit()