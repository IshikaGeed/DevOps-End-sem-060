from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time

driver = webdriver.Chrome()

driver.get("file:///C:/Users/VICTUS/OneDrive/Desktop/Devops CA2/index.html")

time.sleep(2)

driver.find_element(By.ID, "name").send_keys("Ishika")
driver.find_element(By.ID, "email").send_keys("test@gmail.com")
driver.find_element(By.ID, "mobile").send_keys("9876543210")

select = Select(driver.find_element(By.ID, "dept"))
select.select_by_visible_text("CSE")

driver.find_element(By.XPATH, "//input[@value='Male']").click()

driver.find_element(By.ID, "feedback").send_keys(
"This is a very good project and I really liked using this system overall experience was great"
)

driver.find_element(By.XPATH, "//input[@type='submit']").click()

time.sleep(3)

driver.quit()