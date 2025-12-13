-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2025 at 12:52 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `backendjs`
--

-- --------------------------------------------------------

--
-- Table structure for table `kehadirans`
--

CREATE TABLE `kehadirans` (
  `id` int(11) NOT NULL,
  `users_nip` int(11) DEFAULT NULL,
  `status` enum('in','out') DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kehadirans`
--

INSERT INTO `kehadirans` (`id`, `users_nip`, `status`, `createdAt`, `updatedAt`) VALUES
(13, 111, 'in', '2025-12-13 11:02:28', '2025-12-13 11:02:28'),
(14, 111, 'out', '2025-12-13 11:03:28', '2025-12-13 11:03:28'),
(15, 111, 'in', '2025-12-13 11:13:12', '2025-12-13 11:13:12'),
(16, 111, 'out', '2025-12-13 11:13:12', '2025-12-13 11:13:12'),
(17, 111, 'in', '2025-12-13 11:13:13', '2025-12-13 11:13:13'),
(18, 111, 'in', '2025-12-13 11:13:13', '2025-12-13 11:13:13'),
(19, 111, 'in', '2025-12-13 11:13:14', '2025-12-13 11:13:14');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nip` int(11) DEFAULT NULL,
  `nama` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nip`, `nama`, `password`, `createdAt`, `updatedAt`) VALUES
(13, 111, 'Lorem', '$2b$10$xxhX6t/HA2NAtIh0a.fqd.tN/tBci7sM55/yVh44AEUZuW8uNcDIi', '2025-12-13 04:51:58', '2025-12-13 04:51:58'),
(15, 222, 'asd', '$2b$10$oz7k29BwJhrWQu2y7s7bROlUsmYhiBDzh5s9EEi.RzbhyF8B7LpL6', '2025-12-13 09:57:42', '2025-12-13 09:57:42'),
(20, 2223, '', '$2b$10$rBItrP9K9Xk3zsqpITvdVeR7zfRSsLloKN9ETBiYpWO73svni6znq', '2025-12-13 10:13:11', '2025-12-13 10:13:11');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `kehadirans`
--
ALTER TABLE `kehadirans`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nip` (`nip`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `kehadirans`
--
ALTER TABLE `kehadirans`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
