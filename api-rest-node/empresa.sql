-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: empresa
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `empleadodepto`
--

DROP TABLE IF EXISTS `empleadodepto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleadodepto` (
  `nsse` int unsigned NOT NULL,
  `nombreDepto` varchar(25) NOT NULL,
  `fechaIngreso` date NOT NULL,
  `salario` double NOT NULL,
  `puesto` varchar(25) NOT NULL,
  `supervisor` varchar(35) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleadodepto`
--

LOCK TABLES `empleadodepto` WRITE;
/*!40000 ALTER TABLE `empleadodepto` DISABLE KEYS */;
INSERT INTO `empleadodepto` VALUES (123456789,'Sistemas','2015-01-15',27000,'Administrativo','Carlos Gómez'),(456789123,'Sistemas','2012-06-10',18000,'Jefe','Laura Fernández'),(654987321,'Contabilidad','2019-11-01',24750,'Administrativo','Roberto Díaz'),(789123456,'Ventas','2010-08-20',16000,'Jefe','Laura Fernández'),(147258369,'Dirección','2008-04-05',25000,'Gerente','Laura Fernández'),(258369147,'Contabilidad','2014-09-12',17000,'Jefe','Laura Fernández'),(951753852,'Sistemas','2017-05-22',30375,'Administrativo','Carlos Gómez'),(112233445,'Sistemas','2022-03-15',10500,'Desarrollador','Carlos Gómez'),(998877665,'Contabilidad','2016-10-10',14000,'Contador','Roberto Díaz'),(123456789,'Sistemas','2015-01-15',27000,'Administrativo','Carlos Gómez'),(456789123,'Sistemas','2012-06-10',18000,'Jefe','Laura Fernández'),(654987321,'Contabilidad','2019-11-01',24750,'Administrativo','Roberto Díaz'),(789123456,'Ventas','2010-08-20',16000,'Jefe','Laura Fernández'),(147258369,'Dirección','2008-04-05',25000,'Gerente','Laura Fernández'),(258369147,'Contabilidad','2014-09-12',17000,'Jefe','Laura Fernández'),(951753852,'Sistemas','2017-05-22',30375,'Administrativo','Carlos Gómez'),(112233445,'Sistemas','2022-03-15',10500,'Desarrollador','Carlos Gómez'),(998877665,'Contabilidad','2016-10-10',14000,'Contador','Roberto Díaz'),(777,'Sistemas','1991-09-01',10000,'Catedrático','468'),(159,'Mecánica','1995-09-15',15000,'Catedrático','468'),(777,'Sistemas','1991-09-01',10000,'Catedrático','468'),(159,'Mecánica','1995-09-15',15000,'Catedrático','468'),(777,'Sistemas','1991-09-01',10000,'Catedrático','468'),(159,'Mecánica','1995-09-15',15000,'Catedrático','468');
/*!40000 ALTER TABLE `empleadodepto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `empleados`
--

DROP TABLE IF EXISTS `empleados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `empleados` (
  `nombreEmpleado` varchar(100) DEFAULT NULL,
  `nss` int unsigned DEFAULT NULL,
  `fechaNac` date DEFAULT NULL,
  `dir` varchar(150) DEFAULT NULL,
  `sexo` char(1) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `empleados`
--

LOCK TABLES `empleados` WRITE;
/*!40000 ALTER TABLE `empleados` DISABLE KEYS */;
INSERT INTO `empleados` VALUES ('Karen Ponce',777,'1973-05-12','Juan de Barrera 259.Cortinas','f'),('Ruben Apodaca',159,'1967-02-25','Av. Obregon 234, Nueva','m');
/*!40000 ALTER TABLE `empleados` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-29 23:48:47
