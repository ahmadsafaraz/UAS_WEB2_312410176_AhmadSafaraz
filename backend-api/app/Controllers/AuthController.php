<?php

namespace App\Controllers;

use CodeIgniter\RESTful\ResourceController;
use App\Models\UserModel;

class AuthController extends ResourceController
{
    protected $format = 'json';

    public function login()
    {
        $model = new UserModel();

        // Baca input JSON dengan cara yang lebih aman
        $json = $this->request->getJSON();

        $email    = $json->email    ?? null;
        $password = $json->password ?? null;

        if (!$email || !$password) {
            return $this->respond([
                'status'  => 400,
                'message' => 'Email dan password wajib diisi.'
            ], 400);
        }

        $user = $model->where('email', $email)->first();

        if (!$user) {
            return $this->respond([
                'status'  => 401,
                'message' => 'Email atau password salah.'
            ], 401);
        }

        if (!password_verify($password, $user['password'])) {
            return $this->respond([
                'status'  => 401,
                'message' => 'Email atau password salah.'
            ], 401);
        }

        // Generate token
        $token = bin2hex(random_bytes(32));
        $model->update($user['id'], ['token' => $token]);

        return $this->respond([
            'status'  => 200,
            'message' => 'Login berhasil.',
            'data'    => [
                'id'    => $user['id'],
                'nama'  => $user['nama'],
                'email' => $user['email'],
                'token' => $token,
            ]
        ], 200);
    }

    public function logout()
    {
        $authHeader = $this->request->getHeaderLine('Authorization');
        $token = substr($authHeader, 7);

        $model = new UserModel();
        $user  = $model->where('token', $token)->first();

        if ($user) {
            $model->update($user['id'], ['token' => null]);
        }

        return $this->respond([
            'status'  => 200,
            'message' => 'Logout berhasil.'
        ], 200);
    }
}